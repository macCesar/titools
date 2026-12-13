"""Verify the contents of a single native Titanium release ZIP without extracting it."""
import argparse
import hashlib
import json
from pathlib import Path
from zipfile import BadZipFile, ZipFile


def verify(args):
    with ZipFile(args.archive) as archive:
        entries = archive.namelist()
        if len(set(entries)) != len(entries):
            raise ValueError("duplicate archive entries")
        if archive.testzip() is not None:
            raise ValueError("invalid CRC")
        prefix = f"modules/{args.platform}/{args.module_id}/{args.version}/"
        manifest = prefix + "manifest"
        if entries.count(manifest) != 1:
            raise ValueError(f"missing {manifest}")
        fields = {}
        for line in archive.read(manifest).decode("utf-8-sig").splitlines():
            key, sep, value = line.partition(":")
            if sep and not line.lstrip().startswith("#"):
                key = key.strip().lower()
                if key in fields:
                    raise ValueError(f"duplicate manifest field {key}")
                fields[key] = value.strip()
        expected = {"moduleid": args.module_id, "version": args.version,
                    "platform": args.platform, "minsdk": args.min_sdk}
        for key, value in expected.items():
            actual = fields.get(key)
            if key == "platform" and actual == "ios":
                actual = "iphone"
            if actual != value:
                raise ValueError(f"{key}: expected {value}, found {fields.get(key)}")
        for name in args.payload:
            if not name or ".." in name.split("/") or name.startswith("/"):
                raise ValueError(f"invalid payload path: {name}")
            entry = archive.getinfo(prefix + name)
            if entry.is_dir() or not entry.file_size:
                raise ValueError(f"empty payload: {name}")
    sha = hashlib.sha256()
    with args.archive.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            sha.update(block)
    if args.sha256 and args.sha256.lower() != sha.hexdigest():
        raise ValueError("SHA-256 mismatch")
    return {"file": str(args.archive), "size": args.archive.stat().st_size,
            "sha256": sha.hexdigest(), **expected}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--platform", required=True, choices=["android", "iphone"])
    parser.add_argument("--module-id", required=True)
    parser.add_argument("--version", required=True)
    parser.add_argument("--min-sdk", required=True)
    parser.add_argument("--payload", action="append", required=True,
                        help="Required native file relative to the version directory. Repeat for each file.")
    parser.add_argument("--sha256", help="Expected SHA-256 of the verified build")
    args = parser.parse_args()
    try:
        print(json.dumps(verify(args)))
    except (OSError, KeyError, ValueError, BadZipFile, RuntimeError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
