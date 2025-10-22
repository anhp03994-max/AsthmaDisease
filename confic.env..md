# Hướng dẫn Cấu hình pyvenv.cfg

## Giới thiệu
File `pyvenv.cfg` nằm trong thư mục `.venv` và chứa các cài đặt cơ bản cho môi trường ảo Python. File này được tạo tự động khi bạn chạy lệnh `python -m venv .venv`.

## Cấu trúc file
```ini
home = <đường dẫn tới Python gốc>
implementation = CPython
version_info = <phiên bản Python>
virtualenv = <phiên bản virtualenv>
include-system-site-packages = false
version = <phiên bản Python đầy đủ>
executable = <đường dẫn tới Python executable>
command = <lệnh tạo môi trường ảo>
```

## Các thông số quan trọng

### 1. home
- Đường dẫn tới Python interpreter gốc trên máy
- Ví dụ: `home = C:\\Python311`
- **Quan trọng**: Phải trỏ đúng đường dẫn Python trên máy mới

### 2. include-system-site-packages
- `false`: Môi trường ảo hoàn toàn độc lập (khuyến nghị)
- `true`: Cho phép sử dụng packages từ Python hệ thống

### 3. version
- Phiên bản Python đang sử dụng
- Nên dùng Python 3.8 trở lên cho dự án này

## Cách cấu hình trên máy mới

1. **Xóa .venv cũ**:
```powershell
Remove-Item -Recurse -Force .venv
```

2. **Tạo môi trường ảo mới**:
```powershell
python -m venv .venv
```

3. **Kiểm tra cấu hình**:
```powershell
cat .venv/pyvenv.cfg
```

4. **Cài đặt packages**:
```powershell
.\.venv\Scripts\activate
pip install -r requirements.txt
```

## Xử lý lỗi thường gặp

### 1. Python path không đúng
Nếu `home` trong pyvenv.cfg trỏ tới đường dẫn không tồn tại:
1. Xóa .venv
2. Cài đặt lại Python nếu cần
3. Tạo lại môi trường ảo

### 2. Version không tương thích
Nếu version trong pyvenv.cfg khác với yêu cầu:
1. Cài đặt đúng phiên bản Python (3.8+)
2. Tạo lại môi trường ảo

### 3. Packages không tìm thấy
Nếu `include-system-site-packages = false` mà cần package từ hệ thống:
1. Cài đặt lại package trong môi trường ảo
2. KHÔNG nên đổi thành `true`

## Lưu ý quan trọng

1. KHÔNG sửa trực tiếp file pyvenv.cfg
2. Nếu cần thay đổi, tạo lại môi trường ảo
3. Luôn kiểm tra đường dẫn Python trước khi tạo
4. Giữ `include-system-site-packages = false` để tránh xung đột

## Cấu hình khuyến nghị cho dự án
```ini
home = C:\\Python311
implementation = CPython
version_info = 3.11.9.final.0
virtualenv = 20.24.5
include-system-site-packages = false
version = 3.11.9
```

## Kiểm tra cài đặt thành công

1. **Kiểm tra Python version**:
```powershell
.\.venv\Scripts\python.exe --version
```

2. **Kiểm tra môi trường độc lập**:
```powershell
.\.venv\Scripts\pip list
```

3. **Test Flask server**:
```powershell
.\.venv\Scripts\python.exe app.py
```