# Hướng dẫn đưa SLII Coach lên mạng

Toàn bộ app là web tĩnh: không có máy chủ, không có cơ sở dữ liệu, không cần
API key. Vì vậy việc triển khai chỉ là đưa thư mục này lên Vercel.

**Lưu ý quan trọng: để repository ở chế độ Private.** Nội dung trong app lấy từ
sổ tay học viên Servier và mô hình SLII® của Blanchard.

---

## Cách 1 · Nhanh nhất, không cần GitHub (khoảng 2 phút)

Dùng cách này nếu chị chỉ muốn có link để gửi học viên.

1. Giải nén file `slii-coach.zip` ra Desktop. Chị sẽ có thư mục `slii-coach`.
2. Mở trình duyệt, vào **https://vercel.com/new**
3. Đăng nhập (có thể dùng tài khoản GitHub, Google hoặc email).
4. Tìm khu vực kéo thả, thường ghi *"Drag and drop your project folder here"*
   hoặc nút **Deploy** → **Browse**.
5. **Kéo nguyên thư mục `slii-coach`** thả vào đó. Kéo cả thư mục, không phải
   từng file bên trong.
6. Bấm **Deploy**.
7. Xong. Vercel đưa ra link dạng `https://slii-coach-xxxx.vercel.app`

Nhược điểm: sau này muốn sửa thì phải kéo thả lại. Nếu chị muốn sửa xong là tự
cập nhật, dùng Cách 2.

---

## Cách 2 · Qua GitHub, sửa xong tự deploy lại

### Bước A · Tạo repository trên GitHub

1. Vào **https://github.com/new**
2. **Repository name**: `slii-coach`
3. Chọn **Private** (quan trọng).
4. **Không tích** "Add a README file", **không** chọn .gitignore hay license —
   thư mục này đã có sẵn rồi, tích vào sẽ bị trùng.
5. Bấm **Create repository**.

### Bước B · Đưa file lên — chọn một trong hai

#### B1 · Không cần cài gì, làm ngay trên web

1. Ở trang repository vừa tạo, bấm dòng chữ
   **"uploading an existing file"** (nằm ở giữa trang).
2. Mở thư mục `slii-coach` đã giải nén, chọn **tất cả** những thứ bên trong nó:
   `index.html`, `vercel.json`, `README.md`, `HUONG-DAN-TRIEN-KHAI.md`,
   `.gitignore` và thư mục `assets`.
   Kéo thả hết vào ô upload.
   *Kéo nội dung bên trong thư mục, đừng kéo chính thư mục `slii-coach`, nếu
   không file sẽ nằm lồng thêm một cấp và Vercel không tìm thấy `index.html`.*
3. Đợi upload xong, bấm **Commit changes**.

> Nếu Windows không hiện file `.gitignore`: vào File Explorer → tab **View** →
> tích **Hidden items**. Thiếu file này cũng không sao, app vẫn chạy.

#### B2 · Dùng dòng lệnh (nếu máy chị đã có Git)

Mở Terminal hoặc Git Bash, chuyển vào thư mục `slii-coach`, rồi chạy:

```bash
git init
git add -A
git commit -m "SLII Coach"
git branch -M main
git remote add origin https://github.com/<TEN-TAI-KHOAN>/slii-coach.git
git push -u origin main
```

Thay `<TEN-TAI-KHOAN>` bằng tên tài khoản GitHub của chị.

Hoặc chạy sẵn file có trong thư mục này:
- Windows: nhấp đúp **`day-len-github.bat`**
- macOS / Linux: chạy **`bash day-len-github.sh`**

Script sẽ hỏi tên tài khoản GitHub rồi tự làm các bước trên.

### Bước C · Nối Vercel

1. Vào **https://vercel.com/new**
2. Bấm **Import Git Repository**, cho phép Vercel truy cập GitHub nếu nó hỏi.
3. Chọn repository `slii-coach`.
4. Phần cấu hình, để đúng như sau:
   - **Framework Preset**: `Other`
   - **Root Directory**: `./` (để nguyên)
   - **Build Command**: **để trống**
   - **Output Directory**: **để trống**
   - **Install Command**: **để trống**
   - Environment Variables: không cần gì cả
5. Bấm **Deploy**.

Từ giờ mỗi lần chị sửa file và push lên nhánh `main`, Vercel tự deploy lại sau
khoảng 20 giây.

---

## Đổi tên miền cho dễ nhớ

Trong Vercel: chọn project → **Settings** → **Domains** → **Edit** tên miền
`.vercel.app`. Chị có thể đổi thành ví dụ `slii-hifly.vercel.app` nếu tên đó
còn trống. Muốn dùng tên miền riêng như `slii.hifly.asia` thì bấm **Add Domain**
và làm theo hướng dẫn trỏ DNS.

---

## Kiểm tra sau khi có link

Mở link trên điện thoại và thử lần lượt:

- [ ] Trang chủ hiện mô hình SLII, bấm nút **EN** thì mô hình đổi sang tiếng Anh
- [ ] **Thiết lập Mục tiêu**: gõ một câu mục tiêu mơ hồ, bấm chấm, xem có ra
      điểm và từ khóa gợi ý không
- [ ] **Chẩn đoán**: gõ mô tả một nhân viên, xem có ra cấp độ D và phần "vì sao"
- [ ] Bấm **Tải PDF** — mở file ra xem dấu tiếng Việt có đúng không
- [ ] **Coaching 1:1** và **Rà bài tập** cũng thử một lượt

Nếu PDF không tải được trên iPhone: Safari đôi khi chặn tải file. Bảo học viên
mở link bằng Chrome, hoặc bấm giữ để lưu.

---

## Sửa nội dung sau này

| Muốn sửa gì | Mở file nào |
|---|---|
| Chữ trên giao diện, nhãn nút, tiêu đề | `assets/js/i18n.js` |
| Nội dung kiến thức: D1–D4, S1–S4, câu GROW, SBIA, 5A | `assets/js/data.js` |
| Cách chấm mục tiêu, cách chẩn đoán D, từ điển dấu hiệu | `assets/js/engine.js` |
| Tiêu chí rà bài tập BT1/BT2/BT3 | `assets/js/review.js` |
| Màu sắc, kích thước chữ, bố cục | `assets/css/styles.css` |

Sửa xong, nếu dùng Cách 2 thì push lên GitHub là Vercel tự cập nhật.
Nếu dùng Cách 1 thì kéo thả lại thư mục lên Vercel.

Muốn xem thử trước khi đưa lên: nhấp đúp `index.html` để mở bằng trình duyệt.
