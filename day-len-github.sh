#!/usr/bin/env bash
# Đẩy thư mục này lên một repository GitHub rỗng mà bạn đã tạo sẵn.
set -e
cd "$(dirname "$0")"

echo "=============================================="
echo " Đẩy SLII Coach lên GitHub"
echo "=============================================="
echo
echo "Trước khi chạy, hãy tạo một repository RỖNG trên https://github.com/new"
echo "  - Tên gợi ý: slii-coach"
echo "  - Chọn Private"
echo "  - KHÔNG tích 'Add a README file'"
echo

read -r -p "Tên tài khoản (hoặc tổ chức) GitHub của bạn: " OWNER
read -r -p "Tên repository [slii-coach]: " REPO
REPO="${REPO:-slii-coach}"

if [ -z "$OWNER" ]; then echo "Chưa nhập tên tài khoản. Dừng lại."; exit 1; fi

if [ ! -d .git ]; then
  git init
  git branch -M main
fi

git add -A
git commit -m "SLII Coach: cong cu ung dung sau khoa hoc" || echo "(không có thay đổi mới để commit)"
git branch -M main

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/$OWNER/$REPO.git"
else
  git remote add origin "https://github.com/$OWNER/$REPO.git"
fi

echo
echo "Đang đẩy lên https://github.com/$OWNER/$REPO ..."
echo "GitHub sẽ hỏi tên đăng nhập và mật khẩu."
echo "Ở ô mật khẩu, dán Personal Access Token chứ không phải mật khẩu tài khoản."
echo
git push -u origin main

echo
echo "Xong. Giờ vào https://vercel.com/new → Import Git Repository → chọn $REPO"
echo "Framework Preset: Other. Build Command và Output Directory để trống."
