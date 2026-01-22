import urllib.request
import os

urls = [
    ("https://cdn.abacus.ai/images/7b1e6cb7-2e3e-49f4-9f7e-1cd947b82185.png", "family1.png"),
    ("https://cdn.abacus.ai/images/0238af44-1f2a-4742-b777-9b86e53c8bd4.png", "family2.png"),
    ("https://cdn.abacus.ai/images/9b67291c-1570-48ef-acee-206303c6c7b2.png", "family3.png"),
    ("https://cdn.abacus.ai/images/bb9fb756-c359-471e-8cfb-b408ed9f9634.png", "family4.png"),
    ("https://cdn.abacus.ai/images/3a470880-71d0-4442-8ac2-7cd1dd9a63ff.png", "family5.png"),
    ("https://cdn.abacus.ai/images/f1cec529-cb37-4c04-bce0-15d3ca08dca6.png", "family6.png"),
]

for url, filename in urls:
    print(f"Downloading {filename}...")
    urllib.request.urlretrieve(url, filename)
    print(f"  Saved: {filename}")

print("\nAll files downloaded:")
for f in sorted(os.listdir(".")):
    if f.endswith(".png"):
        size = os.path.getsize(f)
        print(f"  {f} - {size/1024:.1f} KB")
