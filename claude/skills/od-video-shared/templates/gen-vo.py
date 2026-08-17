"""Sinh voiceover bằng Kokoro-82M, chạy hoàn toàn offline, không tốn credit.

Copy file này vào <composition>/vo-script/gen.py, sửa VOICE và LINES, rồi chạy
bằng python của venv (KHÔNG phải python hệ thống):

    <đường-dẫn>/.venv-tts/bin/python vo-script/gen.py

Script in ra độ dài từng câu so với khung scene của nó và thoát với mã lỗi nếu có
câu tràn — sửa lời ngắn lại hoặc nới scene trước khi render.

Chuẩn bị một lần:
    python3 -m venv .venv-tts
    .venv-tts/bin/pip install kokoro-onnx soundfile numpy
    sudo apt install espeak-ng          # Debian/Ubuntu
    brew install espeak-ng              # macOS

---------------------------------------------------------------------------
Vì sao không dùng thẳng `hyperframes tts`
---------------------------------------------------------------------------
1. Nó shell ra một python thường không có kokoro_onnx → ta gọi Kokoro trực tiếp.
2. libespeak-ng đóng gói trong wheel espeakng_loader ở nhiều bản là build có
   đường dẫn bảng phiên âm hardcode vào máy CI, và nó bỏ qua mọi biến môi
   trường. Cách chữa chạy được: ghép libespeak-ng của HỆ THỐNG (build chuẩn,
   tôn trọng PHONEMIZER_ESPEAK_DATA_PATH) với bảng phiên âm nằm trong wheel.
   Hàm _configure_espeak() bên dưới tự dò và làm việc đó, và phải chạy TRƯỚC
   khi import kokoro_onnx.
---------------------------------------------------------------------------
"""

import ctypes.util
import glob
import os
import pathlib
import sys

import espeakng_loader

# =========================== CẤU HÌNH ===========================

# af_heart af_nova af_sky (nữ Mỹ) · am_adam am_michael (nam Mỹ)
# bf_emma bf_isabella (nữ Anh) · bm_george (nam Anh)
# Kokoro KHÔNG clone giọng và KHÔNG có tiếng Việt.
VOICE = "bf_emma"
LANG = "en-gb"  # en-us en-gb es fr-fr hi it pt-br ja zh

TOTAL = 45.0  # phải khớp data-duration của root composition

# True  → một track liền mạch dài TOTAL giây, offset nhúng sẵn.
#         BẮT BUỘC khi có nhạc nền (sidechain ducking cần tín hiệu liên tục).
# False → mỗi câu một file rời, gắn bằng data-start riêng. Dễ chỉnh từng câu.
SINGLE_TRACK = True

# (giây bắt đầu, lời). Đặt ngay sau fade-in của scene (~0.4s) để tiếng và hình
# vào cùng lúc. Viết lời BỔ SUNG cho chữ trên màn hình, đừng đọc lại y nguyên.
LINES = [
    (0.40, "Câu một."),
    (6.10, "Câu hai."),
]

# ================================================================


def _find_system_espeak():
    """Dò libespeak-ng của hệ thống. Trả về đường dẫn, hoặc None."""
    found = ctypes.util.find_library("espeak-ng") or ctypes.util.find_library("espeak")
    if found and os.path.isabs(found) and os.path.exists(found):
        return found

    patterns = [
        "/usr/lib/*/libespeak-ng.so*",      # Debian/Ubuntu đa kiến trúc
        "/usr/lib/libespeak-ng.so*",
        "/usr/lib64/libespeak-ng.so*",      # Fedora/RHEL
        "/usr/local/lib/libespeak-ng.so*",
        "/opt/homebrew/lib/libespeak-ng.dylib",   # macOS Apple Silicon
        "/usr/local/lib/libespeak-ng.dylib",      # macOS Intel
    ]
    for pattern in patterns:
        hits = sorted(glob.glob(pattern))
        if hits:
            return hits[-1]

    # ctypes có thể trả về tên file trần (vd "libespeak-ng.so.1") — dò trong
    # các thư mục thư viện quen thuộc.
    if found and not os.path.isabs(found):
        for root in ("/usr/lib", "/usr/lib64", "/usr/local/lib", "/opt/homebrew/lib"):
            for hit in glob.glob(os.path.join(root, "**", found), recursive=True):
                return hit
    return None


def _configure_espeak():
    lib = _find_system_espeak()
    data = str(espeakng_loader.get_data_path())

    if lib:
        os.environ.setdefault("PHONEMIZER_ESPEAK_LIBRARY", lib)
        print(f"espeak: dùng lib hệ thống {lib}")
    else:
        print(
            "espeak: KHÔNG tìm thấy libespeak-ng của hệ thống.\n"
            "  Sẽ thử lib đóng gói trong wheel — nhiều bản wheel hardcode đường dẫn\n"
            "  bảng phiên âm về máy build và sẽ lỗi 'phontab: No such file'.\n"
            "  Nếu lỗi, cài espeak-ng của hệ thống:\n"
            "    sudo apt install espeak-ng      # Debian/Ubuntu\n"
            "    brew install espeak-ng          # macOS",
            file=sys.stderr,
        )
    os.environ.setdefault("PHONEMIZER_ESPEAK_DATA_PATH", data)


_configure_espeak()

import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402
from kokoro_onnx import Kokoro  # noqa: E402


def _find_model():
    """Kokoro cần kokoro-v1.0.onnx + voices-v1.0.bin. Dò các cache thường gặp."""
    roots = [
        pathlib.Path.home() / ".cache" / "hyperframes" / "tts",
        pathlib.Path.home() / ".cache" / "kokoro",
        pathlib.Path(__file__).parent,
    ]
    for root in roots:
        model = next(iter(sorted(root.glob("**/kokoro-v*.onnx"))), None)
        voices = next(iter(sorted(root.glob("**/voices-v*.bin"))), None)
        if model and voices:
            return model, voices
    raise SystemExit(
        "Không tìm thấy model Kokoro. Đã tìm trong:\n  "
        + "\n  ".join(str(r) for r in roots)
        + "\n\nCách lấy model: chạy `npx hyperframes tts \"test\" --output /tmp/t.wav`\n"
        "một lần — nó tải model về cache trước khi lỗi ở bước phiên âm.\n"
        "Hoặc tải thủ công từ trang release của dự án kokoro-onnx."
    )


MODEL, VOICES = _find_model()
print(f"model:  {MODEL}")

ASSETS = pathlib.Path(__file__).parent.parent / "assets"
ASSETS.mkdir(exist_ok=True)

kokoro = Kokoro(str(MODEL), str(VOICES))

rate = None
clips = []
for start, text in LINES:
    samples, rate = kokoro.create(text, voice=VOICE, speed=1.0, lang=LANG)
    clips.append((start, np.asarray(samples, dtype=np.float32)))

# Khung của mỗi câu = tới lúc câu kế tiếp bắt đầu (câu cuối chừa 0.7s đuôi).
next_starts = [s for s, _ in LINES[1:]] + [TOTAL - 0.7]

overruns = []
track = np.zeros(int(TOTAL * rate), dtype=np.float32)

print()
for i, ((start, samples), nxt) in enumerate(zip(clips, next_starts), start=1):
    dur = len(samples) / rate
    budget = nxt - start
    flag = ""
    if dur > budget:
        flag = "  <-- TRÀN"
        overruns.append(f"  câu {i}: {dur:.2f}s vượt khung {budget:.2f}s")
    print(f"câu {i}  bắt đầu={start:6.2f}s  dài={dur:5.2f}s  khung={budget:5.2f}s{flag}")

    if SINGLE_TRACK:
        at = int(start * rate)
        end = min(at + len(samples), len(track))
        track[at:end] += samples[: end - at]
    else:
        sf.write(str(ASSETS / f"vo-s{i}.wav"), samples, rate)

if SINGLE_TRACK:
    sf.write(str(ASSETS / "vo.wav"), track, rate)
    print(f"\nđã ghi assets/vo.wav  {len(track) / rate:.2f}s @ {rate} Hz")
    print("nhớ chạy lại bước ducking sau khi đổi lời:")
    print(
        '  ffmpeg -i assets/music.wav -i assets/vo.wav -filter_complex \\\n'
        '    "[1:a]aresample=48000,aformat=channel_layouts=stereo[key];\\\n'
        '     [0:a][key]sidechaincompress=threshold=0.025:ratio=9:attack=25:release=450[d]" \\\n'
        '    -map "[d]" -ar 48000 -ac 2 -y assets/music-ducked.wav'
    )
else:
    print(f"\nđã ghi {len(clips)} file assets/vo-sN.wav @ {rate} Hz")
    print("cập nhật data-duration của từng thẻ <audio> cho khớp độ dài in ở trên")

print("\nMỌI thẻ <audio> PHẢI có id — thiếu id thì render ra CÂM mà vẫn exit 0.")

if overruns:
    print("\nTRÀN KHUNG — sửa lời ngắn lại hoặc nới scene:")
    print("\n".join(overruns))
    raise SystemExit(1)

print("mọi câu đều vừa khung")
