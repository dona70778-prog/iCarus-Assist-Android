import re

with open('extra-data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find all brand sections and their codes
sections = [
    ('De Dietrich (main)', content.find('"nome": "De Dietrich"')),
    ('De Dietrich (AMC PRO EVO)', content.find('"brand": "De Dietrich"', content.find('"nome": "De Dietrich"') + 100)),
    ('De Dietrich (Vivadens/Naneo)', content.find('"brand": "De Dietrich"', content.find('"brand": "De Dietrich"', content.find('"nome": "De Dietrich"') + 100) + 100)),
    ('Rinnai (main)', content.find('"nome": "Rinnai"')),
    ('Rinnai (extra)', content.find('"brand": "Rinnai"', content.find('"nome": "Rinnai"') + 100)),
    ('Olimpia Splendid (main)', content.find('"nome": "Olimpia Splendid"')),
    ('Olimpia Splendid (updates)', content.find('"brand": "Olimpia Splendid"', content.find('"nome": "Olimpia Splendid"') + 100)),
]

for name, start in sections:
    if start == -1:
        continue
    section = content[start:start+20000]
    codes = re.findall(r'"codice"\s*:\s*"([^"]+)"', section)
    print(f'{name}: {len(codes)} codes')
    
    # Find duplicates
    seen = set()
    duplicates = [c for c in codes if c in seen or seen.add(c)]
    if duplicates:
        print(f'  DUPLICATES: {duplicates}')
    
    # Check case inconsistencies
    lower_codes = [c.lower() for c in codes]
    lower_seen = set()
    case_dups = [c for c in lower_codes if c in lower_seen or lower_seen.add(c)]
    if case_dups:
        print(f'  CASE INCONSISTENCIES: {list(set(case_dups))}')
    
    # Print all codes
    for c in codes:
        print(f'    {c}')
    print()