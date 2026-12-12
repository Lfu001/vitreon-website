"""Render the static site after checking local links."""

from argparse import ArgumentParser
from html.parser import HTMLParser
from pathlib import Path
from shutil import copyfile
from string import Template
from urllib.parse import unquote, urlsplit

REVISION = "32b33eac6c440839e612922ef4ffce983752422d"
ASSETS = ("site.css", "mark.svg")
TITLES = {
    "index": "Embedded relational database for Rust",
    "start": "Get started",
    "guides": "Run the examples",
    "transactions": "Queries and transactions",
    "storage": "Migrations and backups",
}
# Set only after verifying docs.rs for this revision's published version.
DOCS_RS_VERSION = None
# Each entry pairs a Rustdoc item with its definition at REVISION.
API = {
    "reference": ("index.html", "lib.rs"),
    "create": ("struct.Database.html#method.create", "database.rs#L84"),
    "prepare": ("struct.Database.html#method.prepare", "database.rs#L300"),
    "commit": ("struct.Transaction.html#method.commit", "transaction.rs#L305"),
    "retry": ("struct.RetryPolicy.html", "transaction.rs#L30"),
    "status": ("struct.Database.html#method.request_status", "database.rs#L374"),
    "path": ("struct.Target.html#method.path", "target.rs#L50"),
    "history": ("struct.SchemaHistory.html#method.initial", "migration.rs#L264"),
    "migrate": ("struct.Database.html#method.migrate_from", "database.rs#L147"),
    "backup": ("struct.Database.html#method.backup", "database/backup.rs#L168"),
    "restore": ("struct.Admin.html#method.restore", "database/backup.rs#L233"),
    "backup_error": ("enum.BackupError.html", "database/backup.rs#L81"),
}


def api_links(rustdoc):
    if rustdoc:
        return {key: f"../vitreon/{item}" for key, (item, _) in API.items()}
    if DOCS_RS_VERSION:
        base = f"https://docs.rs/vitreon/{DOCS_RS_VERSION}/vitreon"
        return {key: f"{base}/{item}" for key, (item, _) in API.items()}
    base = f"https://github.com/Lfu001/vitreon/blob/{REVISION}/crates/vitreon/src"
    links = {key: f"{base}/{source}" for key, (_, source) in API.items()}
    links["reference"] = "start.html#api"
    return links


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


def check(pages, rustdoc=None):
    rustdoc_links = set(api_links(rustdoc).values()) if rustdoc else set()
    parsed = {name: Links(html) for name, html in pages.items()}
    for name, page in parsed.items():
        for link in page.links:
            url = urlsplit(link or "")
            if url.scheme == "https" and url.hostname:
                continue
            path = unquote(url.path) or name
            fragment = unquote(url.fragment)
            if link in rustdoc_links:
                item = rustdoc / "vitreon" / Path(path).name
                if item.is_file() and (not fragment or f'id="{fragment}"' in item.read_text(encoding="utf-8")):
                    continue
            if (not link or url.scheme or url.netloc
                    or path not in (*parsed, *ASSETS)
                    or fragment and (path not in parsed or fragment not in parsed[path].ids)):
                raise ValueError(f"{name}: broken link {link!r}")


def build(rustdoc=None):
    layout = Template(Path("layout.html").read_text(encoding="utf-8"))
    version = dict(revision=REVISION, short=REVISION[:7])
    version.update(api_links(rustdoc))
    pages = {}
    for path in sorted(Path("pages").glob("*.html")):
        content = Template(path.read_text(encoding="utf-8")).substitute(**version)
        pages[path.name] = layout.substitute(title=TITLES[path.stem], content=content, **version)
    if "index.html" not in pages:
        raise ValueError("Missing home page")
    check(pages, rustdoc)
    output = rustdoc / "guides" if rustdoc else Path("dist")
    output.mkdir(exist_ok=True)
    for asset in ASSETS:
        copyfile(asset, output / asset)
    for name, html in pages.items():
        (output / name).write_text(html, encoding="utf-8")
    print(f"Built {len(pages)} pages and checked local links and fragments.")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--rustdoc", type=Path, help="Build beside local Vitreon docs in target/doc")
    build(parser.parse_args().rustdoc)
