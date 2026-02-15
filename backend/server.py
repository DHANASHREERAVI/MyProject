from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
import os
import qrcode
from PIL import Image, ImageDraw, ImageFont

app = FastAPI()

# ========================
# Ensure 'certificates' folder exists
# ========================
cert_dir = "certificates"
if not os.path.exists(cert_dir):
    os.makedirs(cert_dir)
    print(f"Created missing directory: {cert_dir}")
else:
    print(f"Directory already exists: {cert_dir}")

# Mount folder for static files
app.mount("/certificates", StaticFiles(directory=cert_dir), name="certificates")

# ========================
# Root route
# ========================
@app.get("/")
def read_root():
    return {"message": "Fake Detection App is running!"}

# ========================
# Serve HTML form
# ========================
@app.get("/generate_form", response_class=HTMLResponse)
def generate_form():
    html_content = """
    <html>
        <head><title>Certificate QR Generator</title></head>
        <body>
            <h2>Generate Certificates with QR Codes</h2>
            <form action="/generate_form" method="post">
                <label>Enter names or IDs (comma-separated):</label><br><br>
                <input type="text" name="names" size="50" placeholder="Alice,Bob,Charlie"><br><br>
                <input type="submit" value="Generate Certificates">
            </form>
        </body>
    </html>
    """
    return html_content

# ========================
# Handle form submission and generate certificates
# ========================
@app.post("/generate_form", response_class=HTMLResponse)
def generate_form_post(names: str = Form(...)):
    names_list = [name.strip() for name in names.split(",") if name.strip()]
    created_files = []

    for name in names_list:
        # ------------------------
        # Generate QR code
        # ------------------------
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4,
        )
        qr.add_data(name)
        qr.make(fit=True)
        qr_img = qr.make_image(fill_color="black", back_color="white")

        # ------------------------
        # Create a certificate image
        # ------------------------
        cert_width, cert_height = 800, 600
        cert_img = Image.new("RGB", (cert_width, cert_height), color="white")
        draw = ImageDraw.Draw(cert_img)

        # Add certificate title
        try:
            font_title = ImageFont.truetype("arial.ttf", 40)
            font_name = ImageFont.truetype("arial.ttf", 30)
        except:
            font_title = ImageFont.load_default()
            font_name = ImageFont.load_default()

        draw.text((cert_width//2 - 200, 50), "Certificate of Completion", font=font_title, fill="black")
        draw.text((cert_width//2 - 150, 200), f"Presented to: {name}", font=font_name, fill="black")

        # Paste QR code onto certificate
        qr_img = qr_img.resize((150, 150))
        cert_img.paste(qr_img, (cert_width - 200, cert_height - 200))

        # Save certificate
        file_path = os.path.join(cert_dir, f"{name}_certificate.png")
        cert_img.save(file_path)
        created_files.append(f"/certificates/{name}_certificate.png")

    # Return HTML with clickable links
    links_html = "<br>".join([f'<a href="{f}" target="_blank">{f}</a>' for f in created_files])
    return f"""
    <html>
        <head><title>Certificates Generated</title></head>
        <body>
            <h2>Certificates Generated Successfully!</h2>
            {links_html}<br><br>
            <a href="/generate_form">Go Back</a>
        </body>
    </html>
    """
