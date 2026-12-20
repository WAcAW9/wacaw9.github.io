@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 블로그 올리기

echo.
echo  ===== 블로그 올리기 =====
echo.

git pull --rebase --autostash -q
if errorlevel 1 (
  echo  [오류] GitHub에서 최신 내용을 받아오지 못했어요. 위 메시지를 확인해 주세요.
  pause
  exit /b 1
)

git add -A
git diff --cached --quiet
if errorlevel 1 (
  git status --short
  echo.
  set "MSG="
  set /p "MSG= 커밋 메시지 (예: docs: 새 글 추가 / fix: 오타 수정, 엔터 = 자동): "
  for /f "delims=" %%i in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set "NOW=%%i"
  call :commit
) else (
  echo  새로 바뀐 파일은 없어요.
)

git push
if errorlevel 1 (
  echo.
  echo  [오류] 올리지 못했어요. 위 메시지를 확인해 주세요.
  pause
  exit /b 1
)

echo.
echo  완료! 1~2분 뒤 https://wacaw9.github.io 에 반영돼요.
echo.
pause
exit /b 0

:commit
if "%MSG%"=="" set "MSG=docs: 블로그 업데이트 %NOW%"
git commit -q -m "%MSG%"
exit /b 0
