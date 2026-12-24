"""The common look of the reports in the Actions tab: animated header, badges, charts and meters."""
import os
from urllib.parse import quote

REPO = os.environ.get('GITHUB_REPOSITORY', 'vensemble/adshield')
GREEN, DARK, RED, GREY = '2dbfae', '0f766e', 'c0392b', '586a67'


def header(picture, title, ok):
    """picture: name of a file in docs/. Reports can show pictures only by their address."""
    return f'<img src="https://raw.githubusercontent.com/{REPO}/main/docs/{picture}.webp" alt="" width="100%">\n\n# {"✅" if ok else "⚠️"} {title}\n\n'


def badge(label, value, color=DARK):
    part = lambda text: quote(str(text).replace('-', '--').replace('_', '__'), safe='')
    return f'<img src="https://img.shields.io/badge/{part(label)}-{part(value)}-{color}?style=for-the-badge" alt="{label}: {value}">'


def meter(percent, width=25):
    filled = round(width * percent / 100)
    return f'`{"█" * filled}{"░" * (width - filled)}` {percent:.0f}%'


def pie(title, parts, colors):
    """parts: {name: number}. Mermaid gives the first color to the largest part, so both are sorted here."""
    order = sorted(zip(parts.items(), colors), key=lambda x: -x[0][1])
    theme = ', '.join(f"'pie{i}': '#{color}'" for i, (_, color) in enumerate(order, 1))
    rows = '\n'.join(f'    "{name}" : {number}' for (name, number), _ in order if number)
    return f"```mermaid\n%%{{init: {{'theme': 'base', 'themeVariables': {{{theme}, 'pieOpacity': '1', 'pieSectionTextColor': '#ffffff'}}}}}}%%\npie showData\n    title {title}\n{rows}\n```\n\n"


def details(title, text):
    return f'<details>\n<summary><b>{title}</b></summary>\n\n{text}\n\n</details>\n\n'


def publish(text):
    print(text)
    if summary := os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(summary, 'a', encoding='utf-8') as f:
            f.write(text)
