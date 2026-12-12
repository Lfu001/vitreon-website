"""Render the static site and verify local links before writing dist/."""

from html.parser import HTMLParser
from pathlib import Path
from shutil import copyfile
from string import Template
from urllib.parse import unquote, urlsplit

REVISION = "32b33eac6c440839e612922ef4ffce983752422d"
ASSETS = ("site.css", "mark.svg")
TITLES = {"index": "Embedded relational database for Rust", "start": "Get started"}


class Links(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == "id":
                if not value or value in self.ids:
                    raise ValueError(f"Empty or duplicate id: {value!r}")
                self.ids.add(value)
            if key in ("src", "href"):
                self.links.append(value)


def check(pages):
    parsed = {name: Links(html) for name, html in pages.items()}
    for name, page in parsed.items():
        for link in page.links:
            url = urlsplit(link or "")
            if url.scheme == "https" and url.hostname:
                continue
            path = unquote(url.path) or name
            fragment = unquote(url.fragment)
            if (not link or url.scheme or url.netloc
                    or path not in (*parsed, *ASSETS)
                    or fragment and (path not in parsed or fragment not in parsed[path].ids)):
                raise ValueError(f"{name}: broken link {link!r}")


def build():
    layout = Template(Path("layout.html").read_text(encoding="utf-8"))
    version = dict(revision=REVISION, short=REVISION[:7])
    pages = {}
    for path in sorted(Path("pages").glob("*.html")):
        content = Template(path.read_text(encoding="utf-8")).substitute(**version)
        pages[path.name] = layout.substitute(title=TITLES[path.stem], content=content, **version)
    if "index.html" not in pages:
        raise ValueError("Missing home page")
    check(pages)
    output = Path("dist")
    output.mkdir(exist_ok=True)
    for asset in ASSETS:
        copyfile(asset, output / asset)
    for name, html in pages.items():
        (output / name).write_text(html, encoding="utf-8")
    print(f"Built {len(pages)} pages and checked local links and fragments.")


if __name__ == "__main__":
    build()
