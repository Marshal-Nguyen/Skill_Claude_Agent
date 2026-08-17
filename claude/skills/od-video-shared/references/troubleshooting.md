# Danh mục lỗi HyperFrames — tra theo triệu chứng

Mọi mục dưới đây là lỗi đã gặp thật khi dựng video, kèm thông điệp nguyên văn để
tra bằng grep.

---

## A. Lỗi môi trường — làm hỏng lệnh đầu tiên

### `HyperFrames requires Node.js >= 22 (current: 20.x)`
Shell đang dùng Node cũ. Kiểm tra `node --version` **ngay trong shell đang chạy**,
không tin lần cài trước. Cài/kích hoạt Node 22+ rồi thử lại.

Chú ý: nhiều môi trường có Node cũ ở `PATH` mặc định trong khi bản mới nằm trong
nvm/fnm/volta. Nếu dùng nvm, `nvm use 24` chỉ có hiệu lực trong shell hiện tại.

### `Unknown command: "hyperframes@X.Y.Z"` kèm `To see a list of supported npm commands`
Lệnh `npx` của bạn đang bị chuyển thành `npm` — một số môi trường agent hoặc shell
wrapper có hook viết lại lệnh. Kiểm chứng:

```bash
npx --version        # nếu in ra version của npm chứ không phải npx thì đúng là bị rewrite
```

Cách vòng: khai báo script trong `package.json` rồi gọi qua `npm run`. Bên trong
npm script, npx hoạt động bình thường.

```json
{ "scripts": { "render": "npx --yes hyperframes@0.7.90 render",
               "tts":    "npx --yes hyperframes@0.7.90 tts" } }
```
```bash
npm run render -- --output out.mp4
```

### Render bị giết giữa chừng, không rõ lý do
Đang đi qua daemon Open Design — nó đặt trần 5 phút
(`HYPERFRAMES_RENDER_TIMEOUT_MS` trong `apps/daemon/src/media/index.ts`) và pin
`--workers 1`. Chuyển sang `npm run render` trực tiếp.

### Công cụ tìm kiếm trả kết quả lạ / báo sai cờ dòng lệnh
Một số môi trường agent có hook viết lại `rg`, `grep`, `find`. Nếu nghi ngờ, gọi
bằng đường dẫn tuyệt đối có nháy: `"/usr/bin/rg" -n "pattern" file`.

### Chrome/puppeteer treo khi chụp frame (thường trên macOS)
Bash tool của một số agent CLI bị bọc `sandbox-exec`, Chrome con treo giữa chừng.
Render qua daemon Open Design (tiến trình daemon không bị sandbox), hoặc chạy lệnh
render trong terminal thật thay vì trong agent.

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

Lint **chỉ báo khi có clip khác bắt đầu đúng mốc fade kết thúc**. Composition chưa
có audio vẫn dính lỗi này nhưng im lặng — làm đúng ngay từ đầu.

### `content_overlap ... span inside span`
Do tách hai dòng tiêu đề thành hai `<span display:block>`. Hộp chữ của nhiều font
(ví dụ Poppins: ascender 1050 + descender 350 trên 1000 upm ≈ 1.4em) cao hơn
`line-height` chật (1.0–1.1) nên hộp hai dòng đè nhau.

**Giữ một khối duy nhất, dùng `<br>`**, rồi chỉnh `font-size` cho vừa bề ngang.
Đây là ngoại lệ hợp lệ của luật cấm `<br>`: tiêu đề hiển thị cố ý ngắt dòng.

### `content_overlap` giữa số cỡ lớn và dòng kế tiếp
Chữ số rất lớn với `line-height` nhỏ hơn 1 tràn xuống phần tử dưới. Đặt
`line-height: 1` trở lên cho chữ trên 200px, giảm `font-size` nếu vẫn chạm.

### `gsap_repeat_ceil_overshoot`
> GSAP repeat calculation uses `Math.ceil` which can overshoot the composition duration.

Đổi sang `Math.max(0, Math.floor(total / cycle) - 1)`.

### Contrast dưới 4.5:1
Lint in ra selector CSS và gợi ý màu thay thế cụ thể. Thường là chữ phụ dùng màu
trắng độ mờ thấp (`rgba(255,255,255,0.38)`) trên panel tối. Đổi sang màu đặc.

### `container_overflow ... img inside div`
Hiệu ứng Ken Burns phóng ảnh vượt khung cắt — có chủ ý. Thêm
`data-layout-allow-overflow` vào thẻ `<img>`.

### `text_occluded`
Phần tử `position:absolute` bị panel khác phủ lên. Đưa về normal flow, nâng
`z-index`, hoặc đổi vị trí.

### `google_fonts_import`
Bỏ hẳn thẻ `<link>` Google Fonts, giữ nguyên khai báo `font-family`. Compiler tự
fetch, cache và nhúng `@font-face` tất định — xác nhận bằng dòng log
`Fetched N font face(s) ... Injected deterministic @font-face rules`.

### `system_font_will_alias`
Font hệ thống trong `font-family` sẽ bị thay ở lúc render. Bỏ nó khỏi danh sách
fallback, hoặc dùng thẳng tên font đích.

### `studio_missing_editable_id` (warning)
Không chặn render. Thêm `id` nếu muốn sửa được trong Studio.

---

## C. Lỗi lồng tiếng (Kokoro)

### `The kokoro-onnx package is not installed`
Lệnh `hyperframes tts` gọi một python không có `kokoro_onnx`. Tạo venv riêng và
gọi Kokoro trực tiếp bằng `templates/gen-vo.py`:

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install kokoro-onnx soundfile numpy
```

### `Error processing file '.../espeak-ng-data/phontab': No such file or directory`
Đường dẫn trong thông báo trỏ tới một máy không phải máy bạn (ví dụ chứa
`/home/runner/`, `_dynamic`, hoặc tên thư mục build). Nguyên nhân: thư viện
`libespeak-ng` đóng gói trong wheel python là bản build có đường dẫn bảng phiên âm
hardcode vào máy CI, **và nó bỏ qua mọi biến môi trường**.

Cách chữa: ghép **thư viện espeak-ng của hệ thống** (bản build chuẩn, tôn trọng
biến môi trường) với **bảng phiên âm nằm trong wheel**:

```python
os.environ.setdefault("PHONEMIZER_ESPEAK_LIBRARY", "<đường dẫn libespeak-ng của hệ thống>")
os.environ.setdefault("PHONEMIZER_ESPEAK_DATA_PATH", str(espeakng_loader.get_data_path()))
```

`templates/gen-vo.py` đã tự dò đường dẫn này. Nếu nó báo không tìm thấy, cài
espeak-ng của hệ thống (`apt install espeak-ng` / `brew install espeak-ng`).

Đã thử và **không ăn**: `ESPEAK_DATA_PATH` (ở cả hai mức đường dẫn),
`PHONEMIZER_ESPEAK_PATH`, `EspeakWrapper.set_data_path()`.

Triệu chứng phụ khiến khó debug: tiến trình bị abort ở tầng C nên `print()` đã
buffer biến mất, chỉ còn dòng lỗi trên stderr. Khi debug hãy in ra `stderr` hoặc
dùng `flush=True`.

### `ModuleNotFoundError: No module named 'numpy'` / `'soundfile'`
Đang chạy bằng python hệ thống. Dùng python trong venv:
`.venv-tts/bin/python vo-script/gen.py`

### Không tìm thấy model Kokoro
Chạy `npx hyperframes tts "test" --output /tmp/t.wav` một lần — nó tải model về
cache trước khi lỗi ở bước phiên âm. Hoặc tải thủ công từ trang release của dự án
`kokoro-onnx` và đặt vào đúng thư mục cache mà script in ra.

### Cần tiếng Việt hoặc giọng riêng của khách
Kokoro **không clone giọng** và **không có tiếng Việt** (chỉ en-us, en-gb, es,
fr-fr, hi, it, pt-br, ja, zh). Ba đường:

| | Chi phí | Ghi chú |
|---|---|---|
| Provider TTS trả phí (ElevenLabs / FishAudio / SenseAudio) qua daemon OD | tốn credit | chất lượng clone tốt nhất, cài đặt bằng 0 |
| Engine clone chạy local (Chatterbox cho tiếng Anh; F5-TTS hoặc XTTS-v2 cho đa ngữ) | 0đ sau khi cài | 1–2 GB model, kéo theo torch, có rủi ro xung đột phụ thuộc |
| Khách tự thu giọng | 0đ | chất lượng thật nhất; dùng `hyperframes transcribe` (whisper chạy local, hỗ trợ `-l vi`) để lấy timestamp từng chữ rồi căn scene theo nhịp đọc |

Nếu clone giọng người thật: phải có sự đồng ý của người đó.

---

## D. Lỗi thẩm mỹ — `check` KHÔNG bắt được

Chỉ phát hiện bằng cách trích frame thật ra nhìn. Đây là lý do bước verify thị giác
không được bỏ.

### Chữ mồ côi cuối dòng
`<br>` cưỡng bức cộng với xuống dòng tự nhiên → một từ đứng lẻ một dòng.
Ước lượng: bề ngang khả dụng = chiều rộng khung − 2×padding; font đậm ≈ 0.58×
`font-size` mỗi ký tự. Hạ `font-size` cho tới khi dòng dài nhất vừa khung.

### Chữ đè lên mặt người trong ảnh nền
Với `object-fit: cover`, nếu ảnh khít chiều dọc thì `object-position` **không có
tác dụng theo trục dọc** (không có phần tràn để dịch). Cách chữa: đặt
`transform-origin: 50% 100%` rồi Ken Burns scale > 1 — neo đáy sẽ đẩy chủ thể lên
khỏi vùng chữ.

### Logo mất chữ hoặc có hộp nền lạ
Biến thể logo "cho nền sáng" trong file thiết kế có thể kèm một tấm nền đặc; chữ
trắng nằm trên đó sẽ tàng hình khi đặt lên ảnh tối. **Luôn ghép thử logo lên nền
tối và nhìn** trước khi dùng. Video nền ảnh cần biến thể logo nền trong suốt.

### Ảnh nền quá sáng, chữ khó đọc
Xếp bốn lớp, theo thứ tự này:
1. `filter: brightness(0.86) saturate(1.06)` trên `<img>` — đồng thời gộp nhiều
   ảnh khác nhau về một tông thương hiệu
2. lớp phủ màu thương hiệu ~40% toàn khung — sàn tương phản cho vùng giữa
3. gradient scrim đậm ở trên/dưới, nơi đặt chữ
4. panel `backdrop-filter: blur(16px)` cho khối chữ dày đặc nhất

### Ảnh nguồn quá nhỏ
Ảnh dưới ~600px chiều ngang sẽ nhoè khi phủ khung dọc 1080×1920. Kiểm kích thước
thật trước khi chọn — kho ảnh trong file thiết kế thường lẫn cả bản thumbnail nhỏ
lẫn bản gốc.

---

## E. Lỗi verify — tưởng xong mà chưa xong

### `hasAudio:true` nhưng video vẫn câm
Thiếu `id` trên `<audio>` (mục B). Luôn `ffprobe` kiểm stream audio thật.

### `volumedetect` / `silencedetect` không in ra gì
Đang dùng `-v error`, nó nuốt output mức INFO. Bỏ cờ đó đi.

### `silencedetect` không phát hiện gì dù có nhạc nền
Đúng — nhạc chạy liên tục thì không có khoảng lặng. Muốn chứng minh tiếng nói có
trong bản mix thì lọc dải giọng 300–3400 Hz rồi so bản có tiếng với bản chỉ nhạc,
ở cửa sổ có lời và cửa sổ trống. Chênh 2–3 dB ở cửa sổ có lời và ~0 dB ở cửa sổ
trống là bằng chứng sạch.

### Đổi lời thoại xong nhạc chìm sai chỗ
Quên chạy lại bước ducking. File nhạc đã duck bị khoá theo track voiceover cũ.
