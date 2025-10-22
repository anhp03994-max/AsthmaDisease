# Hướng dẫn sử dụng Môi trường Ảo Python (.venv)

## Giới thiệu
Thư mục `.venv` trong dự án này là một môi trường ảo Python (Virtual Environment). Nó giúp cô lập các dependencies và phiên bản Python cho dự án, tránh xung đột với các dự án khác và Python hệ thống.

## Cấu trúc
```
.venv/
├── Scripts/          # Chứa các executable và scripts
│   ├── python.exe    # Python interpreter của môi trường ảo
│   ├── pip.exe      # Package installer
│   └── activate     # Script kích hoạt môi trường ảo
└── Lib/             # Thư viện Python và packages đã cài đặt
```

## Các package đã cài đặt
- **Flask & Flask-CORS**: Web server và CORS middleware
- **NumPy & Pandas**: Xử lý dữ liệu
- **Scikit-learn**: Machine Learning
- **Matplotlib & Seaborn**: Visualization
- **Jupyter**: Notebook interface

## Cách sử dụng

### 1. Kích hoạt môi trường ảo
```powershell
# Trong PowerShell
.\.venv\Scripts\activate
```

### 2. Chạy Python từ môi trường ảo
```powershell
# Chạy file Python
.\.venv\Scripts\python.exe app.py

# Chạy Jupyter Notebook
.\.venv\Scripts\jupyter notebook
```

### 3. Cài đặt packages mới
```powershell
.\.venv\Scripts\pip install <package-name>
```

### 4. Xem danh sách packages
```powershell
.\.venv\Scripts\pip list
```

### 5. Xuất danh sách dependencies
```powershell
.\.venv\Scripts\pip freeze > requirements.txt
```

## Tạo môi trường ảo mới (cho người khác muốn chạy dự án)

1. Tạo môi trường ảo mới:
```powershell
python -m venv .venv
```

2. Kích hoạt môi trường:
```powershell
.\.venv\Scripts\activate
```

3. Cài đặt dependencies:
```powershell
pip install -r requirements.txt
```

## Lưu ý quan trọng
- Luôn sử dụng Python từ môi trường ảo (.\.venv\Scripts\python.exe) khi chạy dự án
- Không chỉnh sửa trực tiếp các file trong .venv
- Nếu gặp lỗi, thử xóa .venv và tạo lại từ requirements.txt

## Troubleshooting

### 1. Lỗi không tìm thấy module
```powershell
# Kiểm tra xem đang dùng Python từ môi trường nào
.\.venv\Scripts\python.exe -c "import sys; print(sys.executable)"
```

### 2. Lỗi khi cài package
```powershell
# Cập nhật pip
.\.venv\Scripts\python.exe -m pip install --upgrade pip
```

### 3. Xóa và tạo lại môi trường
```powershell
# Xóa thư mục .venv cũ
Remove-Item -Recurse -Force .venv

# Tạo mới và cài đặt lại
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
```