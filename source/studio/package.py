"""Build a reproducible source archive or a checked, portable offline edition.
Run at the project root after building the reading room and journal. No directory
recursion outside the explicit source and publication lists.
"""

from __future__ import annotations
from argparse import ArgumentParser
from pathlib import Path
from hashlib import sha256
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile, ZipInfo
from unicodedata import normalize
from tempfile import TemporaryDirectory
import json
import os
import re

base = Path(__file__).resolve().parents[1]
SOURCE = "制作源包.zip"
PORTABLE = "缘起经济学·续页版"
PROGRAMME = "从这里开始.html"
BOOK = "缘起经济学·第124页.html"
SAMPLES = (
    "两封来信/其一 · 多花144分钟.png",
    "两封来信/其二 · 省下6分钟.png",
    "字样与校对单/缘起经济学.png",
    "字样与校对单/缘起经济学.svg",
    "字样与校对单/缘起经济学.json",
    "字样与校对单/交稿前六问.md",
)
RELEASE = (
    PROGRAMME,
    BOOK,
    "装帧手记.html",
    "装帧手记.pdf",
    "清晨五点.mp4",
    "两封信.mp4",
    "清晨五点·海报.png",
    "两封信·海报.png",
    "双环书.usdz",
    "共读工作纸.pdf",
    "换班·双人纸上实验.pdf",
    *SAMPLES,
    SOURCE,
)
TEXT = {".js", ".mjs", ".json", ".css", ".html", ".md", ".py", ".txt", ".svg"}
STORE = {".jpg", ".woff2", ".webp", ".png", ".mp4", ".usdz", ".zip", ".gz", ".pdf"}


def digest(data):
    return sha256(data).hexdigest()


def sources():
    files = set()

    def select(pattern):
        found = set(base.glob(pattern))
        assert found, pattern
        files.update(found)

    for name in (
        "package.json",
        "package-lock.json",
        "README.md",
        ".gitignore",
        "build.mjs",
        "chars.py",
        "LICENSES.txt",
    ):
        select(name)
    for ext in ["js", "css", "json", "txt"]:
        select("src/**/*." + ext)
    for group, allowed in [
        ("docs", "md"),
        ("site", "mjs svg jpg png"),
        ("studio", "py mjs"),
        ("paper", "py mjs html js css"),
        ("qa", "py mjs txt"),
        ("dawn", "mjs js json py"),
        ("dawn/type", "woff2 json"),
        ("dawn/art", "webp"),
        ("album", "html mjs js json css py"),
        ("album/art", "webp"),
        ("design", "md py mjs js html css txt json"),
        ("design/font", "woff2 gz"),
        ("design/plates", "webp"),
        ("assets", "pdf"),
        ("assets/font", "woff2 txt"),
        ("assets/original", "webp"),
        ("assets/atelier", "webp"),
        ("assets/brand", "png svg"),
        ("assets/bell", "webp"),
        ("assets/rack", "webp"),
    ]:
        for ext in allowed.split():
            select(group + "/*." + ext)
    for name in (
        "lens.mjs",
        "reader.mjs",
        "window.html",
        "sequence.json",
        "threads.py",
        "splice.py",
        "titles.py",
        "requirements.txt",
    ):
        select("film/" + name)
    for directory, cardinality in [
        ("assets/original", 123),
        ("design/plates", 35),
        ("dawn/art", 2),
        ("assets/rack", 3),
        ("album/art", 63),
    ]:
        assert sum(path.parent == base / directory for path in files) == cardinality, directory
    data = {}
    for p in files:
        local = p.relative_to(base)
        assert not p.is_symlink() and p.is_file() and p.resolve().is_relative_to(base)
        assert not {"dist", "tmp", ".git", "node_modules", "__pycache__", "output"} & set(local.parts)
        buf = p.read_bytes()
        if p.suffix in TEXT:
            content = buf.decode("utf-8")
            # These source files should not contain machine-specific paths.
            assert not re.search(r"(?:/Users/|/home/)[\w.-]+/", content), local
        if p.suffix == ".json":
            json.loads(buf)
        data[local.as_posix()] = buf
    return data


def write_archive(destination, prefix, entries):
    destination.parent.mkdir(parents=True, exist_ok=True)
    if destination.is_symlink():
        raise ValueError("Refusing a symlink output.")
    # A partial zip should never replace the last complete one.
    with TemporaryDirectory(dir=destination.parent) as parent:
        tmp = Path(parent) / "partial.zip"
        hashes = {}
        with ZipFile(tmp, "w", allowZip64=True) as z:
            for name in sorted(entries):
                data = entries[name]
                assert data and not name.startswith("/") and ".." not in Path(name).parts, name
                key = normalize("NFC", prefix + "/" + name)
                assert key not in hashes
                hashes[key] = digest(data)
                info = ZipInfo(key, (2026, 12, 16, 0, 0, 0))
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                mode = ZIP_STORED if Path(name).suffix in STORE else ZIP_DEFLATED
                z.writestr(info, data, compress_type=mode, compresslevel=8)
        with ZipFile(tmp) as z:
            assert z.testzip() is None
            assert set(z.namelist()) == set(hashes)
            for k, h in hashes.items():
                assert digest(z.read(k)) == h, k
        os.replace(tmp, destination)
    print(
        destination.name,
        len(entries),
        "files",
        destination.stat().st_size,
        "bytes",
        digest(destination.read_bytes()),
    )


def edition(folder):
    answer = {}
    for name in RELEASE:
        p = folder / name
        assert p.is_file() and not p.is_symlink() and p.resolve().is_relative_to(folder), p
        answer[name] = p.read_bytes()
    assert all(
        (
            b'<script id="yqEdition" type="application/json">{}</script>' in answer[BOOK],
            SOURCE.encode() in answer[PROGRAMME],
        )
    )
    assert answer[BOOK] == (base / "dist" / "缘起经济学.html").read_bytes()
    for file in [
        PROGRAMME,
        "装帧手记.html",
        SOURCE,
        "装帧手记.pdf",
        "双环书.usdz",
        "清晨五点.mp4",
        "两封信.mp4",
        "清晨五点·海报.png",
        "两封信·海报.png",
        *SAMPLES[:2],
    ]:
        assert answer[file] == (base / "dist" / file).read_bytes(), file
    assert answer["共读工作纸.pdf"] == (base / "assets/workshop.pdf").read_bytes()
    assert answer["换班·双人纸上实验.pdf"] == (base / "assets/handover.pdf").read_bytes()
    with ZipFile(folder / SOURCE) as z:
        assert not z.testzip()
        for k, v in sources().items():
            assert z.read("yuanqi/" + k) == v, k
    return answer


if __name__ == "__main__":
    cli = ArgumentParser(description=__doc__)
    cli.add_argument("--portable", type=Path, help="Checked, already assembled edition directory")
    cli.add_argument(
        "--out",
        type=Path,
        help="ZIP path. Defaults to dist/制作源包.zip or an archive beside the edition",
    )
    args = cli.parse_args()
    if args.portable:
        root = args.portable.resolve()
        write_archive(args.out or root.parent / (PORTABLE + ".zip"), PORTABLE, edition(root))
    else:
        write_archive(args.out or base / "dist" / SOURCE, "yuanqi", sources())
