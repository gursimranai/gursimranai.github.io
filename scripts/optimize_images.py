
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE_ASSETS = ROOT / "source-assets"
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "optimized-assets"

MAX_WIDTH = 1600
MAX_HEIGHT = 1200
WEBP_QUALITY = 82

SUPPORTED_EXTENSIONS = {".png", ".jpg", ".jpeg"}

TARGETS = [
    SOURCE_ASSETS / "images",
    SOURCE_ASSETS / "social-preview.png",
]


def get_targets() -> list[Path]:
    files: list[Path] = []

    for target in TARGETS:
        if target.is_file():
            files.append(target)
        elif target.is_dir():
            files.extend(
                path
                for path in target.rglob("*")
                if path.is_file()
                and path.suffix.lower() in SUPPORTED_EXTENSIONS
                and OUTPUT not in path.parents
            )

    return sorted(set(files))


def optimize_image(source: Path) -> tuple[Path, int, int]:
    relative_path = source.relative_to(SOURCE_ASSETS)
    output_path = OUTPUT / relative_path.with_suffix(".webp")

    output_path.parent.mkdir(parents=True, exist_ok=True)

    with Image.open(source) as original:
        image = original.copy()

        image.thumbnail(
            (MAX_WIDTH, MAX_HEIGHT),
            Image.Resampling.LANCZOS,
        )

        if image.mode not in ("RGB", "RGBA"):
            image = image.convert(
                "RGBA" if "transparency" in image.info else "RGB"
            )

        image.save(
            output_path,
            format="WEBP",
            quality=WEBP_QUALITY,
            method=6,
        )

    return output_path, source.stat().st_size, output_path.stat().st_size


def main() -> None:
    files = get_targets()

    if not files:
        print("No supported image files found.")
        sys.exit(1)

    total_original = 0
    total_optimized = 0
    successful = 0
    failed = 0

    print("\n========== IMAGE OPTIMIZATION ==========\n")

    for source in files:
        try:
            output, original_size, optimized_size = optimize_image(source)

            successful += 1
            total_original += original_size
            total_optimized += optimized_size

            reduction = (
                100 * (original_size - optimized_size) / original_size
                if original_size
                else 0
            )

            print(f"Source: {source.relative_to(ROOT)}")
            print(f"Output: {output.relative_to(ROOT)}")
            print(f"Original: {original_size / 1024:.2f} KB")
            print(f"Optimized: {optimized_size / 1024:.2f} KB")
            print(f"Reduction: {reduction:.1f}%")
            print("-" * 50)

        except Exception as error:
            failed += 1
            print(f"FAILED: {source}")
            print(f"Reason: {error}")

    print("\n========== SUMMARY ==========")
    print(f"Images discovered: {len(files)}")
    print(f"Successfully optimized: {successful}")
    print(f"Failed: {failed}")
    print(f"Original total: {total_original / 1024 / 1024:.2f} MB")
    print(f"Optimized total: {total_optimized / 1024 / 1024:.2f} MB")

    if total_original:
        reduction = 100 * (total_original - total_optimized) / total_original
        print(f"Overall reduction: {reduction:.1f}%")

    print(f"\nOutput directory: {OUTPUT.relative_to(ROOT)}")

    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
