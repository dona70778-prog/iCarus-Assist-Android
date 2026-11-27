import json

with open('brands_output.json.bak', 'r', encoding='utf-16') as f:
    data = json.load(f)

result = []
for brand in data:
    result.append({
        "nome": brand['nome'],
        "paese": brand['paese'],
        "sito": brand['sito'],
        "note": brand['note'],
        "models": [m['nome'] for m in brand['models']],
        "codes": [c['codice'] for c in brand['codes']]
    })

with open('parsed_brands.json', 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False, indent=2)

print(f"Parsed {len(result)} brands, saved to parsed_brands.json")
