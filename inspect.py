import json

with open('brands_output.json.bak', 'rb') as f:
    raw = f.read(100)
    print("First 100 bytes (hex):", raw[:50].hex())
    print("First 100 bytes (repr):", repr(raw[:50]))
