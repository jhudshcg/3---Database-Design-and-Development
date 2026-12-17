"""Check the offline guides, or refresh their navigation and rebuild the student ZIP."""

import argparse
from html.parser import HTMLParser
from io import BytesIO
from pathlib import Path
import posixpath
import re
from textwrap import indent
from urllib.parse import unquote, urlsplit
from zipfile import ZIP_DEFLATED, ZipFile

STAFF = Path(__file__).resolve().parent
STUDENTS = STAFF.parent / "26_27"
ARCHIVE = STAFF.parent / "Hampshire Digital Collective - student resources.zip"
NAV = re.compile(r'^([ ]*)<nav aria-label="Project">.*?</nav>', re.M | re.S)


class Page(HTMLParser):
    def __init__(self, name, source):
        super().__init__()
        self.name = name
        self.ids = set()
        self.links = []
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if "id" in attr:
            key = attr["id"]
            if key in self.ids:
                raise ValueError(f"{self.name} has a duplicate ID {key}")
            self.ids.add(key)
        for key in ("href", "src"):
            if attr.get(key):
                self.links.append(attr[key])


def render_nav(name, source, template):
    href = f'href="{name}"'
    nav = template.replace(href, href + ' aria-current="page"')
    result, count = NAV.subn(lambda match: indent(nav, match[1]), source)
    if count != 1:
        raise ValueError(f"Expected one project navigation in {name}")
    return result


def check_links(files, pages):
    # The SQLite lab uses lesson names as fragments instead of element IDs.
    lessons = re.findall(r"""lesson\(\s*['"]([^'"]+)['"]""", files["guide/lessons.js"].decode())
    pages["practice.html"].ids.update(lessons)
    for name, page in pages.items():
        for link in page.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            path = posixpath.normpath(unquote(url.path)) if url.path else name
            anchor = unquote(url.fragment)
            if path not in files or (anchor and path in pages and anchor not in pages[path].ids):
                raise ValueError(f"Broken link in {name} → {link}")
    print(f"Checked {len(pages)} pages and {len(lessons)} lab lessons.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check without writing any files")
    args = parser.parse_args()

    files = {}
    for path in sorted(STUDENTS.rglob("*")):
        relative = path.relative_to(STUDENTS)
        if path.is_file() and not any(part.startswith((".", "~$")) for part in relative.parts):
            files[relative.as_posix()] = path.read_bytes()

    template = (STAFF / "navigation.html").read_text(encoding="utf-8").strip()
    if not NAV.fullmatch(template):
        raise ValueError("Expected one project navigation in navigation.html")
    pages, changed = {}, []
    for name, data in files.items():
        if name.endswith(".html"):
            source = render_nav(name, data.decode(), template)
            if source.encode() != data:
                changed.append(name)
                files[name] = source.encode()
            pages[name] = Page(name, source)
    check_links(files, pages)
    if args.check:
        if changed:
            raise SystemExit("Navigation needs refreshing in " + ", ".join(changed))
        return

    # Only write after checking the complete set, including the new navigation.
    buffer = BytesIO()
    with ZipFile(buffer, "w", ZIP_DEFLATED) as archive:
        for name, data in files.items():
            archive.writestr(name, data)
    with ZipFile(buffer) as archive:
        if archive.testzip():
            raise ValueError("The new ZIP failed verification")
    for name in changed:
        (STUDENTS / name).write_bytes(files[name])
    temporary = ARCHIVE.with_suffix(".zip.tmp")
    temporary.write_bytes(buffer.getvalue())
    temporary.replace(ARCHIVE)
    print(f"Packed {len(files)} files into {ARCHIVE.name}.")


if __name__ == "__main__":
    main()
