"""Sinh voiceover bằng Kokoro-82M, chạy hoàn toàn offline, không tốn credit.

Copy file này vào <composition>/vo-script/gen.py, sửa VOICE và LINES, rồi chạy:

    ../.venv-tts/bin/python vo-script/gen.py

Script in ra độ dài từng câu so với khung scene của nó và cảnh báo OVERRUN nếu
câu nào tràn — sửa lời cho ngắn lại hoặc nới scene trước khi render.

---------------------------------------------------------------------------
Vì sao không dùng thẳng `hyperframes tts`
---------------------------------------------------------------------------
1. Nó shell ra một python không có kokoro_onnx → ta gọi Kokoro trực tiếp bằng
   .venv-tts của project.
2. libespeak-ng.so trong wheel espeakng_loader là bản build `_dynamic` có đường
   dẫn phoneme table hardcode về máy CI (/home/runner/...) và bỏ qua mọi biến
   môi trường. Cách chữa duy nhất chạy được: ghép libespeak-ng bản HỆ THỐNG
   (build chuẩn, tôn trọng PHONEMIZER_ESPEAK_DATA_PATH) với bảng phoneme nằm
   trong wheel. Hai dòng os.environ bên dưới làm đúng việc đó và phải chạy
   TRƯỚC khi import kokoro_onnx.
---------------------------------------------------------------------------
"""

import os
import pathlib

import espeakng_loader

os.environ.setdefault(
    "PHONEMIZER_ESPEAK_LIBRARY", "/usr/lib/x86_64-linux-gnu/libespeak-ng.so.1"
)
os.environ.setdefault(
    "PHONEMIZER_ESPEAK_DATA_PATH", str(espeakng_loader.get_data_path())
)

import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402
from kokoro_onnx import Kokoro  # noqa: E402

# =========================== CẤU HÌNH ===========================

# af_heart af_nova af_sky (nữ Mỹ) · am_adam am_michael (nam Mỹ)
# bf_emma bf_isabella (nữ Anh) · bm_george (nam Anh)
# Kokoro KHÔNG clone giọng và KHÔNG có tiếng Việt.
VOICE = "bf_emma"
LANG = "en-gb"  # en-us en-gb es fr-fr hi it pt-br ja zh

TOTAL = 45.0  # phải khớp data-duration của root composition

# True  → một track liền mạch 45s, offset nhúng sẵn.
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

CACHE = pathlib.Path.home() / ".cache" / "hyperframes" / "tts"
MODEL = CACHE / "models" / "kokoro-v1.0.onnx"
VOICES = CACHE / "voices" / "voices-v1.0.bin"
ASSETS = pathlib.Path(__file__).parent.parent / "assets"

if not MODEL.is_file() or not VOICES.is_file():
    raise SystemExit(f"thiếu model kokoro trong {CACHE}")

kokoro = Kokoro(str(MODEL), str(VOICES))
ASSETS.mkdir(exist_ok=True)

rate = None
clips = []
for start, text in LINES:
    samples, rate = kokoro.create(text, voice=VOICE, speed=1.0, lang=LANG)
    clips.append((start, np.asarray(samples, dtype=np.float32)))

# Khung của mỗi câu = tới lúc câu kế tiếp bắt đầu (câu cuối chừa 0.7s đuôi).
next_starts = [s for s, _ in LINES[1:]] + [TOTAL - 0.7]

overruns = []
track = np.zeros(int(TOTAL * rate), dtype=np.float32)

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

print("\nMỌI thẻ <audio> PHẢI có id — thiếu id thì render ra CÂM mà không báo lỗi.")

if overruns:
    print("\nTRÀN KHUNG — sửa lời ngắn lại hoặc nới scene:")
    print("\n".join(overruns))
    raise SystemExit(1)

print("mọi câu đều vừa khung")
