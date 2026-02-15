# index.py
import requests

url = "http://127.0.0.1:8000/detect"
data = {"text": "This is a fake certificate"}

response = requests.post(url, json=data)
print(response.json())
