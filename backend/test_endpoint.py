import requests

url = "http://localhost:5001/generate"
data = {
    "subject": "Physics",
    "topics": "Gravity",
    "difficulty": "Medium",
    "marks": "100",
    "duration": "3 Hours"
}

try:
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
