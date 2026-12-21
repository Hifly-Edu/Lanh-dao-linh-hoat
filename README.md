# SLII Coach — công cụ ứng dụng sau khóa học

Web app tĩnh dành cho học viên sau khóa **Lãnh đạo theo Tình huống (SLII®)**.
Học viên mô tả tình huống thật bằng lời của mình, app đọc câu chữ đó và gợi ý
kịch bản hội thoại, rồi xuất ra PDF cá nhân hóa mang đi họp 1:1.

- HTML/CSS/JS tĩnh. Mặc định không cần backend. Khi điền `config.js` thì đăng nhập và dữ liệu nằm trên Supabase (xem `supabase/HUONG-DAN-MAY-CHU.md`).
- **Song ngữ Việt – Anh**, chuyển bằng nút VI/EN trên thanh trên cùng.
- **Nhập text tự do** ở mọi ô — không ép học viên chọn theo dropdown có sẵn.
- **Tone màu navy HiFly**, không chèn logo.

## Bốn module

| # | Module | Học viên nhập | App trả về |
|---|--------|---------------|------------|
| 01 | Thiết lập Mục tiêu | Câu mục tiêu sẽ nói với nhân viên | Chấm SMART (nhấn trọng số vào **Cụ thể** và **Phù hợp**), từ khóa còn thiếu, khung viết lại, chấm lại bản viết lại |
| 02 | Chẩn đoán | Nhiệm vụ cụ thể + mô tả con người ở đúng việc đó | Cấp độ D1–D4, phong cách S tương thích, **phần "vì sao"** trích đúng dấu hiệu bắt được trong câu của học viên, nhu cầu của cấp độ đó. Nút **Conversation Starter** và **Follow-up (GROW)** |
| 03 | Coaching 1:1 | Tình huống tự do + vài dữ kiện thật | Ba khung chạy cùng một tình huống: **Ràng buộc trách nhiệm (GROW)**, **SBIA**, **5A** |
| 04 | Rà bài tập | Dán bài BT1 / BT2 / BT3 đã làm | Rà từng phần: **Phù hợp** hoặc **Cần chỉnh**, trích chữ của học viên, gợi ý **Trước → Sau**, Điểm sáng, một việc làm thử tuần tới |

Module 04 theo đúng quy ước nhận xét bài tập: **không chấm điểm, không xếp loại,
không so sánh học viên với nhau**, và trong văn bản trả về dùng "Lãnh đạo theo
tình huống" thay cho tên viết tắt.

## Engine hoạt động thế nào

Toàn bộ logic là **rule-based, chạy trong trình duyệt** (`assets/js/engine.js`,
`assets/js/review.js`):

- Chuẩn hóa tiếng Việt (bỏ dấu, hạ chữ thường) rồi dò theo từ điển dấu hiệu.
- **Chẩn đoán D**: tính điểm hai trục — Năng lực (làm việc ↔ học việc) và Cam kết
  (cao/ổn định ↔ thấp/biến động) — rồi chiếu vào ma trận 2×2 để ra D1–D4.
  App luôn hiện bằng chứng nó bắt được, và học viên bấm một nút là đổi cấp độ.
- **Chấm SMART**: dò con số, mốc đầu–đích, ngày tháng, điểm kiểm tra, cách kiểm
  chứng, từ ngữ mơ hồ, và chữ "để / nhằm" cho tiêu chí Phù hợp.
- **Đọc tình huống**: phân loại 10 dạng vấn đề quen gặp (trễ hạn, chất lượng,
  hứa không làm, phòng vệ, giao khoán ngược, phối hợp kém, thái độ, tự đánh giá
  cao/thấp hơn thực tế, thoái trào) rồi điền dữ kiện thật của học viên vào mẫu câu.

Không có lời gọi mạng nào ngoài Google Fonts và jsPDF trên CDN.

## PDF

Xuất bằng **jsPDF**, nhúng sẵn font **Be Vietnam Pro** đã rút gọn
(`assets/js/fonts/`) nên dấu tiếng Việt hiển thị đúng và chữ trong PDF vẫn
chọn/copy được. Mỗi PDF gồm đầu trang màu navy, dữ kiện của học viên, kịch bản,
và vài dòng kẻ trống để ghi tay trong lúc họp.

## Chạy thử tại máy

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

Mở thẳng `index.html` bằng trình duyệt cũng chạy được.

## Triển khai lên Vercel

1. Đẩy repo này lên GitHub.
2. Vercel → **Add New… → Project** → chọn repo.
3. Framework Preset để **Other**, Build Command để trống, Output Directory để trống.
4. **Deploy**. Mỗi lần push lên nhánh chính là Vercel tự deploy lại.

Không cần biến môi trường. `vercel.json` đã đặt sẵn cache cho thư mục `assets/`.

## Cấu trúc

```
index.html
vercel.json
assets/
  css/styles.css          bảng màu navy HiFly, responsive, có style in
  js/data.js              kho kiến thức song ngữ: D1–D4, S1–S4, SMART, GROW, SBIA, 5A, ràng buộc trách nhiệm
  js/i18n.js              chuỗi giao diện tiếng Việt và tiếng Anh
  js/engine.js            bộ luật: chẩn đoán D, chấm SMART, đọc tình huống, dựng kịch bản
  js/review.js            rà bài tập BT1 / BT2 / BT3
  js/pdf.js               dựng PDF A4
  js/app.js               điều hướng, dựng giao diện, mô hình SLII vẽ bằng SVG
  js/fonts/               font Be Vietnam Pro nhúng cho jsPDF
```

## Nguồn nội dung

Sổ tay học viên SLII® (bản tiếng Việt và tiếng Anh) và bộ Conversation Starter
GROW của chương trình Lãnh đạo theo Tình huống — PERSOL Consulting.
Thuật ngữ tiếng Anh lấy đúng theo bản ENG của sổ tay.
SLII® là mô hình của The Ken Blanchard Companies.
