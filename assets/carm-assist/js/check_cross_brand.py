import re

with open('extra-data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find all codes across the entire file
all_codes = re.findall(r'"codice"\s*:\s*"([^"]+)"', content)
print(f"Total codes in file: {len(all_codes)}")

# Find all duplicates across the entire file
seen = {}
for i, code in enumerate(all_codes):
    if code not in seen:
        seen[code] = []
    seen[code].append(i)

print("\n=== CROSS-BRAND DUPLICATES (codes appearing in multiple places) ===")
for code, positions in seen.items():
    if len(positions) > 1:
        print(f"  '{code}' appears {len(positions)} times at positions: {positions[:10]}{'...' if len(positions) > 10 else ''}")

# Check for numeric codes that might be confused
numeric_codes = [c for c in all_codes if c.isdigit()]
print(f"\n=== NUMERIC CODES (potential confusion) ===")
for c in sorted(set(numeric_codes), key=int):
    count = all_codes.count(c)
    if count > 1:
        print(f"  '{c}' appears {count} times")

# Check case inconsistencies
lower_to_original = {}
for code in all_codes:
    lower = code.lower()
    if lower not in lower_to_original:
        lower_to_original[lower] = set()
    lower_to_original[lower].add(code)

print("\n=== CASE INCONSISTENCIES (same code different case) ===")
for lower, variants in lower_to_original.items():
    if len(variants) > 1:
        print(f"  {lower}: {sorted(variants)}")