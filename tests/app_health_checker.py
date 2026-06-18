
import requests

url = "https://www.google.com"

try:
    response = requests.get(url, timeout=5)

    if response.status_code == 200:
        print("Application Status: UP")
        print("Status Code:", response.status_code)
    else:
        print("Application Status: DOWN")
        print("Status Code:", response.status_code)

except requests.exceptions.RequestException as e:
    print("Application Status: DOWN")
    print("Error:", e)