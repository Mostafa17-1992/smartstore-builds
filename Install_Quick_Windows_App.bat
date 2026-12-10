@echo off
title Install Zree'a Studio
echo Creating Desktop Shortcut for Zree'a Studio...
set "URL=https://mostafa17-1992.github.io/smartstore-3d/web-github-pages/index.html?store=ST-1001"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('$env:USERPROFILEDesktop${st.nameEn || storeId}.lnk'); $s.TargetPath = 'msedge.exe'; $s.Arguments = '--app=' + '%URL%'; $s.Save()"
echo Done! Shortcut created on Desktop.
pause
