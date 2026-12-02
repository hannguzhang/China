#!/bin/bash
# Nháy đúp để mở công cụ quản lý hình (chỉ chạy trên máy này). Đóng cửa sổ Terminal để tắt.
cd "$(dirname "$0")"
PY=/usr/bin/python3; [ -x /Library/Developer/CommandLineTools/usr/bin/python3 ] && PY=/Library/Developer/CommandLineTools/usr/bin/python3
exec "$PY" may-chu.py
