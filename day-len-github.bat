@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==============================================
echo  Day SLII Coach len GitHub
echo ==============================================
echo.
echo Truoc khi chay, hay tao mot repository RONG tai https://github.com/new
echo   - Ten goi y: slii-coach
echo   - Chon Private
echo   - KHONG tich "Add a README file"
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo Khong tim thay Git tren may nay.
  echo Tai Git tai https://git-scm.com/download/win roi chay lai file nay.
  echo Hoac dung cach upload trong HUONG-DAN-TRIEN-KHAI.md, muc B1, khong can cai gi.
  pause
  exit /b 1
)

set /p OWNER="Ten tai khoan (hoac to chuc) GitHub cua ban: "
if "%OWNER%"=="" ( echo Chua nhap ten tai khoan. Dung lai. & pause & exit /b 1 )

set "REPO="
set /p REPO="Ten repository [slii-coach]: "
if "%REPO%"=="" set "REPO=slii-coach"

if not exist ".git" git init

git add -A
git commit -m "SLII Coach: cong cu ung dung sau khoa hoc"
git branch -M main
git remote remove origin 2>nul
git remote add origin "https://github.com/%OWNER%/%REPO%.git"

echo.
echo Dang day len https://github.com/%OWNER%/%REPO% ...
echo GitHub se hoi tai khoan va mat khau.
echo O o mat khau, dan Personal Access Token chu khong phai mat khau tai khoan.
echo.
git push -u origin main

echo.
echo Xong. Gio vao https://vercel.com/new - Import Git Repository - chon %REPO%
echo Framework Preset: Other. Build Command va Output Directory de trong.
pause
