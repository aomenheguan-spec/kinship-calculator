"""Bundle the calculator as a standalone HTML file using only Python's standard library."""
import argparse
import base64
import re
from pathlib import Path

from src.art import build_art
from src.icons import ICONS

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / 'index.html'


def read(name):
    return (ROOT / name).read_text(encoding='utf-8')


def encode(name):
    return base64.b64encode((ROOT / name).read_bytes()).decode('ascii')


def render():
    parts = {
        'LIB': read('vendor/relationship.min.js'),
        'ENGINE': read('src/kin.js'),
        'PORTRAITS': read('src/portraits.js'),
        'CSS': read('src/style.css') + '\n' + read('src/festival.css'),
        'LION': read('assets/lion.svg'),
        'LIONCODE': encode('assets/lion.svg'),
        'ART': build_art(),
        'APP': read('src/app.js') + '\n' + read('src/effects.js'),
        'LICENSES': read('licenses/relationship-MIT.txt') + '\n\n' + read('licenses/ma-shan-zheng-OFL.txt'),
        'FONT': encode('assets/title.woff2'),
    }
    for key, paths in ICONS.items():
        parts['i:' + key] = (
            '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" '
            'stroke="currentColor" stroke-width="2.1" stroke-linecap="round" '
            f'stroke-linejoin="round">{paths}</svg>'
        )
    return re.sub(r'\{\{([a-zA-Z:]+)\}\}', lambda match: parts[match[1]], read('src/template.html'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail if index.html is missing or out of date')
    args = parser.parse_args()
    page = render().encode('utf-8')
    if args.check:
        if not OUTPUT.is_file() or OUTPUT.read_bytes() != page:
            raise SystemExit('Please run python3 build.py to refresh index.html.')
        print('index.html is up to date.')
    else:
        OUTPUT.write_bytes(page)
        print(f'Built index.html ({len(page):,} bytes).')
