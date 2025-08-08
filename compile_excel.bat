@echo off
:: 设置控制台代码页为UTF-8
chcp 65001 > nul

echo 正在启动编译脚本...

:: 检查Node.js是否安装
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js，请先双击msi文件安装Node.js
    pause
    exit /b 1
)

:: 设置工作目录为脚本所在目录
cd /d "%~dp0"

:: 检查脚本是否存在
if not exist "scripts\index.js" (
    echo 错误: 未找到编译脚本 scripts\index.js
    pause
    exit /b 1
)

:: 执行脚本
echo 开始执行编译脚本...
node scripts\index.js

:: 检查脚本执行结果
if %errorlevel% neq 0 (
    echo 错误: 脚本执行失败
) else (
    echo 脚本执行完成
)

pause
