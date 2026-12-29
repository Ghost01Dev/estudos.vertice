"""Execute python .github/integridade.py para conferir ou use --atualizar após revisar as mudanças."""
import argparse
import base64
import hashlib
import re
from pathlib import Path

arg = argparse.ArgumentParser(description=__doc__)
arg.add_argument('--atualizar', action='store_true')
options = arg.parse_args()
site = Path(__file__).resolve().parent.parent / 'cyberforge'
html = site / 'index.html'
content = html.read_text(encoding='utf-8')
entries = set()


def digest(match):
    tag, filename, _, previous = match.groups()
    data = (site / filename).read_bytes()
    entries.add(filename)
    checksum = base64.b64encode(hashlib.sha384(data).digest()).decode()
    if checksum == previous:
        return match[0]
    version = hashlib.sha384(data).hexdigest()[:14]
    return f'{tag}{filename}?v={version}" integrity="sha384-{checksum}"'


pattern = r'((?:<script src="|<link rel="stylesheet" href="))([\w.-]+)\?v=([^"]+)" integrity="sha384-([^"]+)"'
updated = re.sub(pattern, digest, content)
if entries != {file.name for file in site.iterdir() if file.suffix in {'.css', '.js'}}:
    raise SystemExit("Confira as referências aos arquivos JavaScript e CSS no index.html.")
if updated != content:
    if not options.atualizar:
        raise SystemExit("Integridade divergente. Revise os arquivos e atualize as referências.")
    html.write_text(updated, encoding='utf-8', newline='\n')
print(f"{len(entries)} arquivos conferidos.")
