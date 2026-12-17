#!/usr/bin/env bash
# t2：exiftool 读写照片 EXIF，核对「拍摄时间是否晚于上架前测试」。运行：bash trials/t2_exiftool.sh
set -e; cd "$(dirname "$0")"; ET="perl exiftool-src/exiftool"
/usr/bin/python3 - <<'PY'
from PIL import Image
for n in ("front_white","back_label"): Image.new("RGB",(64,40),(250,250,250)).save(f"out/{n}.jpg",quality=90)
PY
$ET -q -overwrite_original -DateTimeOriginal="2026:12:17 14:05:00" -Make="TrialCam" out/front_white.jpg
$ET -q -overwrite_original -DateTimeOriginal="2025:03:02 09:00:00" out/back_label.jpg
$ET -json -DateTimeOriginal -Make -ImageSize out/front_white.jpg out/back_label.jpg > out/exif.json
cat out/exif.json
