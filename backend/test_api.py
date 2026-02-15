import requests

url = "http://127.0.0.1:8000/detect"
data = {"text": "This is a fake certificate"}

try:
    response = requests.post(url, json=data)
    response.raise_for_status()
    print("API Response:", response.json())
except requests.exceptions.RequestException as e:
    print("Error:", e)
