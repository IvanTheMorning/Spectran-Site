@echo off
setlocal EnableExtensions DisableDelayedExpansion
title Spectran - local preview

pushd "%~dp0spectran-site" || goto missing_project

where node.exe >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Install Node.js 22.12 or later and run this file again.
    goto error
)
if not exist "node_modules\vite\bin\vite.js" (
    echo [ERROR] Dependencies are missing. Run npm.cmd ci in the spectran-site folder.
    goto error
)
if not exist "dist\index.html" (
    echo [ERROR] The site has not been built. Run npm.cmd run build in the spectran-site folder.
    goto error
)

echo Starting the Spectran preview. Close this window to stop it.
set "BROWSER="
set "BROWSER_ARGS="
node.exe "node_modules\vite\bin\vite.js" preview --host 127.0.0.1 --open
if errorlevel 1 (
    echo [ERROR] The Spectran preview stopped with an error.
    goto error
)
popd
exit /b 0

:error
popd
pause
exit /b 1

:missing_project
echo [ERROR] The spectran-site folder must be next to this file.
pause
exit /b 1
