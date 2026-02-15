import { useState } from "react";

export default function CertificateUpload() {
  const [file, setFile] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("certificate", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setQrCode(`http://127.0.0.1:8000/${data.qr_code}`);
      setMessage(`Uploaded: ${data.filename}`);
    } catch (err) {
      console.error(err);
      setMessage("Upload failed!");
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-100 to-gray-200">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-xl text-center transition-transform transform hover:scale-105">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Upload Your Certificate
        </h2>

        <input
          type="file"
          onChange={handleFileChange}
          className="mb-4 px-4 py-3 border border-gray-300 rounded-lg w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-colors mt-2"
        >
          Upload
        </button>

        {message && (
          <p className="mt-4 text-gray-700 font-medium">{message}</p>
        )}

        {qrCode && (
          <div className="mt-8 flex flex-col items-center bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg border border-blue-200">
            <h3 className="font-semibold text-gray-800 mb-3 text-lg">
              Your QR Code
            </h3>
            <img
              src={qrCode}
              alt="QR Code"
              className="border-2 border-blue-400 p-2 rounded-lg shadow-md"
            />
            <p className="mt-3 text-sm text-gray-600">
              Scan this QR code to view your certificate
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
