# 🚀 Hướng dẫn nhanh

## Bước 1: Cài đặt dependencies

```bash
npm install
```

## Bước 2: Chạy ứng dụng

```bash
# Development
npm run dev

# Production
npm start
```

## Bước 3: Test ứng dụng

Mở trình duyệt và truy cập:
- http://localhost:3000 - Trang chủ
- http://localhost:3000/health - Health check
- http://localhost:3000/api/users - Danh sách users

## Bước 4: Chạy tests

```bash
npm test
```

## Bước 5: Chạy với Docker

```bash
# Build image
docker build -t devops-demo .

# Chạy container
docker run -p 3000:3000 devops-demo

# Hoặc dùng docker-compose
docker-compose up
```

## Bước 6: Thiết lập CI/CD

1. Push code lên GitHub repository
2. Vào Settings > Secrets > Actions
3. Thêm secrets:
   - `DOCKER_USERNAME`: Tên đăng nhập Docker Hub
   - `DOCKER_PASSWORD`: Mật khẩu Docker Hub
4. Push code lên branch `main` hoặc `develop` để trigger pipeline

## Kiểm tra CI/CD Pipeline

1. Vào tab "Actions" trên GitHub repository
2. Xem workflow runs và logs
3. Kiểm tra các jobs: Test, Build, Deploy

