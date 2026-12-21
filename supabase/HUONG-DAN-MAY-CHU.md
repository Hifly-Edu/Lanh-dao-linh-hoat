# Bật máy chủ (Supabase, gói Free)

1. Vào https://supabase.com, đăng ký bằng GitHub, tạo project mới. Region: Singapore.
2. SQL Editor → dán `supabase/01-thiet-lap.sql` → Run.
3. SQL Editor → dán file `02-tao-tai-khoan.sql` (file riêng, không nằm trên GitHub),
   điền mật khẩu giảng viên → Run. Kết quả: 26 dòng.
4. Authentication → phần đăng ký người dùng → tắt "Allow new users to sign up".
5. Project Settings → API: chép Project URL và khóa publishable (hoặc anon) vào `config.js`.
   Không bao giờ dán khóa secret / service_role.
6. Đẩy `config.js` lên nhánh chính, Vercel tự deploy.

## Khi vận hành

- Giảng viên đăng nhập tên `HIFLY` → nút **Dữ liệu lớp** → xem hoặc tải file CSV.
- Gói Free tạm dừng project khi ít hoạt động trong 1 tuần: vào dashboard bấm **Resume project**
  (làm được trong 90 ngày).
- Học viên quên mật khẩu: chạy trong SQL Editor (đổi email và mật khẩu tạm). Chạy đủ cả hai lệnh,
  để học viên bị bắt đổi mật khẩu lại.

```sql
update auth.users set encrypted_password = extensions.crypt('MAT-KHAU-TAM', extensions.gen_salt('bf',10))
  where email = 'bach.hoang.dat@slii.local';
update public.profiles set must_change = true
  where id = (select id from auth.users where email = 'bach.hoang.dat@slii.local');
```
