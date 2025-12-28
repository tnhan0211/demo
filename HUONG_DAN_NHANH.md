# 🚀 HƯỚNG DẪN NHANH - DEMO DEVOPS CI/CD

## ⚡ Chạy nhanh trong 3 bước:

### 1️⃣ Cài đặt dependencies
```bash
cd frontend
npm install
```

### 2️⃣ Chạy ứng dụng
```bash
npm run dev
```

### 3️⃣ Mở trình duyệt
Truy cập: **http://localhost:5173**

---

## 📋 Các lệnh hữu ích:

### Frontend
- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Preview production build

### Backend (từ thư mục gốc)
- `npm start` - Chạy server
- `npm run dev` - Chạy với nodemon (auto-reload)
- `npm test` - Chạy tests

### Docker
- `docker-compose up` - Chạy với Docker
- `docker build -t devops-demo .` - Build image

---

## 🎯 Tính năng demo:

✅ Dashboard thống kê  
✅ 7 bước Pipeline mô phỏng  
✅ Terminal logs  
✅ Chọn môi trường Staging/Production  
✅ Mô phỏng lỗi ngẫu nhiên  

---

## ❌ Xử lý lỗi:

**Port đã được sử dụng?**
```bash
# Tìm process
netstat -ano | findstr :5173

# Dừng process (Windows)
taskkill /PID <PID> /F
```

**Trang trắng?**
- Mở F12 → Console xem lỗi
- Kiểm tra `npm install` đã chạy chưa

**Không kết nối được?**
- Thử `http://127.0.0.1:5173` thay vì `localhost`
- Kiểm tra server có đang chạy không

---

## 📁 Cấu trúc project:

```
Demo/
├── frontend/        # React app (port 5173)
├── server.js        # Backend API (port 3000)
├── tests/           # Test files
└── Dockerfile       # Docker config
```

---

**Chúc bạn demo thành công! 🎉**

