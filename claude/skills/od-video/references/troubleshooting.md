# Danh mục lỗi HyperFrames — tra theo triệu chứng

Mọi mục dưới đây là lỗi đã gặp thật, kèm thông điệp nguyên văn để tra bằng grep.

---

## A. Lỗi môi trường — làm hỏng lệnh đầu tiên

### `HyperFrames requires Node.js >= 22 (current: 20.x)`
Shell mặc định dùng Node 20. Mở đầu mọi phiên bằng:
```bash
export PATH="$HOME/.nvm/versions/node/v24.18.0/bin:$PATH"
```

### `Unknown command: "hyperframes@0.7.90"` / `To see a list of supported npm commands`
`npx` bị hook rewrite thành `npm`. Không gọi `npx` trực tiếp từ shell. Thêm script
vào `package.json` rồi `npm run <script> -- <args>`:
```json
{ "scripts": { "render": "npx --yes hyperframes@0.7.90 render",
               "tts":    "npx --yes hyperframes@0.7.90 tts" } }
```

### Render bị giết giữa chừng, không rõ lý do
Đang đi qua daemon OD. `HYPERFRAMES_RENDER_TIMEOUT_MS = 5*60*1000`
(`apps/daemon/src/media/index.ts:3981`). Chuyển sang `npm run render` trực tiếp.

### `rg` chạy ra kết quả của grep, báo `invalid option -- 'g'`
Hook rewrite `rg`. Gọi bằng đường dẫn có nháy: `"/usr/bin/rg" -n "pattern" file`.

---

## B. Lỗi lint chặn render

### `media_missing_id`
> `<audio>` has data-start but no id attribute. The renderer requires id to
> discover media elements — **this audio will be SILENT in renders.**

Nguy hiểm nhất vì render vẫn exit 0 và xuất ra video câm. Thêm `id` cho mọi
`<audio>`/`<video>` có timing.

### `gsap_exit_missing_hard_kill`
> GSAP exit on "#s1" ends at the 7.35s clip start boundary without a matching
> tl.set hard kill. Non-linear seeking can land after the fade and leave stale
> visibility state.

Đang fade `opacity` trực tiếp lên phần tử `class="clip"`. Tách `.scene` (vỏ clip)
khỏi `.scene-inner` (nội dung), fade trên lớp trong, thêm
`tl.set(inner, {opacity:0}, outAt + duration)`.

Lưu ý: lint **chỉ báo khi có clip khác bắt đầu đúng mốc fade kết thúc**. Composition
không audio vẫn có lỗi này nhưng im lặng — sửa ngay từ đầu, đừng chờ lint nhắc.

### `content_overlap ... span.ln inside span.o`
Tách hai dòng headline thành hai `<span display:block>`. Hộp chữ Poppins cao
~1.4em (ascender 1050 + descender 350 / 1000 upm) trong khi `line-height` chỉ 1.08
→ hộp hai dòng đè nhau.

**Giữ một khối duy nhất, dùng `<br>`**, chỉnh `font-size` cho vừa bề ngang. Đây là
ngoại lệ hợp lệ của luật cấm `<br>`: display title hai tông cố ý ngắt dòng.

### `content_overlap #s2-count inside div.s2-l2`
Số cỡ lớn với `line-height` nhỏ hơn 1 tràn xuống phần tử kế tiếp. Đặt
`line-height: 1` trở lên cho chữ trên 200px, và giảm `font-size` nếu vẫn chạm.

### `gsap_repeat_ceil_overshoot`
> GSAP repeat calculation uses `Math.ceil` which can overshoot the composition duration.

Đổi sang `Math.max(0, Math.floor(total / cycle) - 1)`.

### Contrast dưới 4.5:1
Lint in ra selector CSS thuần và gợi ý màu thay thế cụ thể. Thường là chữ phụ dùng
`rgba(255,255,255,0.38)` trên panel tối. Đổi sang màu đặc (ví dụ `rgb(150,160,182)`).

### `container_overflow ... img inside div`
Ken Burns phóng ảnh vượt khung cắt — có chủ ý. Thêm `data-layout-allow-overflow`
vào thẻ `<img>`.

### `text_occluded ... inside div.phone`
Phần tử `position:absolute` bị panel khác phủ lên. Đưa nó về normal flow, hoặc
nâng `z-index`, hoặc đổi vị trí.

### `google_fonts_import`
Bỏ hẳn thẻ `<link>` Google Fonts, giữ nguyên khai báo `font-family`. Compiler tự
fetch, cache và nhúng `@font-face` tất định — kiểm bằng dòng log
`Fetched N font face(s) ... Injected deterministic @font-face rules`.

### `studio_missing_editable_id` (warning)
Không chặn render. Thêm `id` nếu muốn sửa được trong Studio.

---

## C. Lỗi TTS Kokoro

### `The kokoro-onnx package is not installed`
`hyperframes tts` gọi python hệ thống. Dùng `.venv-tts/bin/python` gọi Kokoro trực
tiếp — xem `templates/gen-vo.py`.

### `Error processing file '/home/runner/work/espeakng-loader/.../phontab': No such file or directory`
`libespeak-ng.so` trong wheel là bản build `_dynamic` hardcode đường dẫn data về
máy CI, **bỏ qua `ESPEAK_DATA_PATH` lẫn `PHONEMIZER_ESPEAK_DATA_PATH`**.

Ghép lib hệ thống với data trong wheel:
```python
os.environ.setdefault("PHONEMIZER_ESPEAK_LIBRARY", "/usr/lib/x86_64-linux-gnu/libespeak-ng.so.1")
os.environ.setdefault("PHONEMIZER_ESPEAK_DATA_PATH", str(espeakng_loader.get_data_path()))
```
Đã thử và **không ăn**: `ESPEAK_DATA_PATH` (cả hai mức đường dẫn),
`PHONEMIZER_ESPEAK_PATH`, `EspeakWrapper.set_data_path()`.

Triệu chứng phụ: tiến trình bị abort ở tầng C nên `print()` buffered biến mất —
chỉ thấy dòng lỗi stderr. In ra `stderr` hoặc `flush=True` khi debug.

### `ModuleNotFoundError: No module named 'numpy'`
Python hệ thống không có numpy. Dùng `.venv-tts/bin/python`.

### Cần tiếng Việt hoặc giọng riêng
Kokoro **không clone giọng** và **không có tiếng Việt**. Ba đường:

| | Chi phí | Ghi chú |
|---|---|---|
| ElevenLabs / FishAudio / SenseAudio qua daemon OD | tốn credit | chất lượng clone tốt nhất, cài đặt bằng 0 |
| Chatterbox (EN) hoặc F5-TTS / XTTS-v2 (đa ngữ) local | 0đ sau khi cài | ~1-2GB model, kéo torch, rủi ro phụ thuộc |
| User tự thu giọng | 0đ | chất lượng thật nhất; dùng `hyperframes transcribe` (whisper local, có `-l vi`) để lấy timestamp và căn scene theo nhịp đọc |

---

## D. Lỗi thẩm mỹ — `check` KHÔNG bắt được

Chỉ phát hiện bằng cách trích frame thật ra nhìn. Đây là lý do bước verify thị giác
không được bỏ.

### Chữ mồ côi cuối dòng
`<br>` cưỡng bức cộng với xuống dòng tự nhiên → một từ đứng lẻ một dòng.
Đo: bề ngang khả dụng = 1080 − 2×padding. Poppins 900 ≈ 0.58×font-size mỗi ký tự.
Hạ `font-size` cho tới khi dòng dài nhất vừa khung.

### Chữ đè lên mặt người trong ảnh nền
Với `object-fit: cover` mà ảnh khít chiều dọc thì `object-position` **không có tác
dụng theo trục dọc** (không có phần tràn để dịch). Cách chữa: đặt
`transform-origin: 50% 100%` rồi Ken Burns scale >1 — neo đáy sẽ đẩy chủ thể lên
khỏi vùng chữ.

### Logo mất chữ / có hộp nền lạ
Biến thể `Logo / Light` trong Figma có thể kèm tấm nền sáng đặc; chữ trắng nằm trên
đó thành tàng hình khi đặt lên ảnh tối. **Luôn ghép thử logo lên nền tối và nhìn**
trước khi dùng. Cần biến thể logo nền trong suốt cho video.

### Ảnh nền quá sáng, chữ khó đọc
Xếp bốn lớp, theo thứ tự này:
1. `filter: brightness(0.86) saturate(1.06)` trên `<img>` — đồng thời gộp nhiều ảnh
   khác nhau về một tông
2. `.tint` phủ màu brand ~40% toàn khung — sàn tương phản cho vùng giữa
3. `.scrim-top` / `.scrim-bot` gradient đậm ở nơi đặt chữ
4. `.plate` panel `backdrop-filter: blur(16px)` cho khối chữ dày đặc nhất

### Ảnh nguồn quá nhỏ
Ảnh dưới ~600px chiều ngang sẽ nhoè khi phủ khung 1080×1920. Kiểm kích thước thật
trước khi chọn — kho Figma thường lẫn cả bản thumbnail 232×288 và bản gốc 1856×2304.

---

## E. Lỗi verify — tưởng xong mà chưa xong

### `hasAudio:true` nhưng video vẫn câm
Thiếu `id` trên `<audio>` (mục B). Luôn `ffprobe` kiểm stream audio thật.

### `volumedetect` / `silencedetect` không in ra gì
Đang dùng `-v error`, nó nuốt output mức INFO. Bỏ cờ đó đi.

### `silencedetect` không phát hiện gì dù có nhạc nền
Đúng — nhạc chạy liên tục thì không có khoảng lặng. Muốn chứng minh tiếng nói có
trong mix thì lọc dải giọng 300–3400 Hz rồi so bản có tiếng với bản chỉ nhạc, ở cửa
sổ có lời và cửa sổ trống. Chênh 2–3 dB ở cửa sổ có lời và 0 dB ở cửa sổ trống là
bằng chứng sạch.

### Đổi lời thoại xong nhạc chìm sai chỗ
Quên chạy lại bước ducking. `music-ducked.wav` bị khoá theo track VO cũ.
