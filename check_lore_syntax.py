with open('src/data/lore.ts', 'r', encoding='utf-8', errors='ignore') as f:
    lines = f.readlines()

print("Scanning for suspicious lines:")
for i, line in enumerate(lines):
    # Search for occurrences of '`]?' or similar oddities at the end of lines
    if '`]?' in line or '`]?' in line or ']?`' in line or '`],' in line or '`]' in line:
        # Print lines around the area
        print(f"Line {i+1}: {line.strip()}")
