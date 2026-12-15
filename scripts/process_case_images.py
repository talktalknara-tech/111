"""시공사례(계양구) 현장 사진 가공 스크립트.

블로그 기존 업로드 사진과의 중복 매칭을 피하기 위해 EXIF 회전 보정, 8% 가장자리 크롭,
미세한 밝기/대비/선명도 보정, EXIF 메타데이터 전면 제거, 최대 폭 1200px 리사이즈,
JPEG(quality=85) 저장을 수행한다.
"""

from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "attachments" / "2026-12-15"
OUT = ROOT / "public" / "cases" / "gyeyang-01"

# 단계별 원본 사진 (워터마크·인물 얼굴이 없는 컷만 사용)
JOBS = [
    ("temp_1797329027419.1913114517-ced53d665eae4915822d73ceb1d48b73.jpg", "step1.jpg"),  # 내시경 진단
    ("temp_1797329027405.1913114517-fc43f2836b3743f8be2013f6d89ff808.jpg", "step2.jpg"),  # 플렉스 샤프트
    ("temp_1797329027316.1913114517-11d49e8a67a34755a5e0be03d82ee320.jpg", "step3.jpg"),  # 이물질 인양
    ("temp_1797329027330.1913114517-cdb30b922a07434dbc80a066e01073b8.jpg", "step4.jpg"),  # 통수 확인
]

CROP_RATIO = 0.08
MAX_WIDTH = 1200
QUALITY = 85


def process(src: Path, dst: Path) -> tuple[int, int]:
    with Image.open(src) as raw:
        img = ImageOps.exif_transpose(raw)
        img = img.convert("RGB")

        w, h = img.size
        dx, dy = int(w * CROP_RATIO), int(h * CROP_RATIO)
        img = img.crop((dx, dy, w - dx, h - dy))

        img = ImageEnhance.Brightness(img).enhance(1.04)
        img = ImageEnhance.Contrast(img).enhance(1.06)
        img = ImageEnhance.Sharpness(img).enhance(1.15)

        if img.width > MAX_WIDTH:
            new_h = round(img.height * MAX_WIDTH / img.width)
            img = img.resize((MAX_WIDTH, new_h), Image.LANCZOS)

        # EXIF 등 모든 메타데이터를 버린 새 이미지로 저장
        clean = Image.new("RGB", img.size)
        clean.paste(img)

        dst.parent.mkdir(parents=True, exist_ok=True)
        clean.save(dst, "JPEG", quality=QUALITY, optimize=True, progressive=True)

    return clean.size


def main() -> None:
    for name, out_name in JOBS:
        src = SRC / name
        dst = OUT / out_name
        size = process(src, dst)
        print(f"{out_name}: {size[0]}x{size[1]}  {dst.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
