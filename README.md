# DevOps & CI/CD Demo Project

## 📚 Giới thiệu

Đây là một dự án demo nhằm minh họa các khái niệm và thực hành về **DevOps** và **CI/CD** (Continuous Integration/Continuous Deployment).

## 🎯 Mục tiêu

- Hiểu rõ về DevOps và các nguyên tắc của nó
- Thực hành thiết lập CI/CD pipeline
- Áp dụng containerization với Docker
- Tự động hóa quy trình phát triển phần mềm

---

## 📖 DevOps là gì?

**DevOps** (Development + Operations) là một văn hóa và phương pháp làm việc kết hợp giữa phát triển phần mềm (Development) và vận hành hệ thống (Operations).

### Các nguyên tắc chính của DevOps:

1. **Collaboration (Hợp tác)**: Phá vỡ rào cản giữa Dev và Ops
2. **Automation (Tự động hóa)**: Tự động hóa các quy trình lặp đi lặp lại
3. **Continuous Integration (Tích hợp liên tục)**: Tích hợp code thường xuyên
4. **Continuous Deployment (Triển khai liên tục)**: Tự động deploy code lên production
5. **Monitoring (Giám sát)**: Theo dõi hiệu suất và sự cố
6. **Infrastructure as Code (IaC)**: Quản lý infrastructure bằng code

### Lợi ích của DevOps:

- ✅ Giảm thời gian phát hành sản phẩm
- ✅ Tăng chất lượng code
- ✅ Giảm lỗi trong production
- ✅ Cải thiện collaboration
- ✅ Tăng tốc độ phát triển

---

## 🔄 CI/CD là gì?

**CI/CD** là viết tắt của **Continuous Integration** và **Continuous Deployment/Delivery**.

### Continuous Integration (CI)

**CI** là quy trình tự động hóa việc tích hợp code từ nhiều developers vào một repository chung.

**Quy trình CI:**
1. Developer push code lên repository
2. Tự động trigger build
3. Chạy tests
4. Chạy linter/static analysis
5. Build artifacts
6. Báo cáo kết quả

**Lợi ích:**
- Phát hiện lỗi sớm
- Giảm conflict khi merge code
- Đảm bảo chất lượng code

### Continuous Deployment/Delivery (CD)

**CD** là quy trình tự động deploy code lên các môi trường (staging, production).

**Quy trình CD:**
1. Code đã pass tất cả tests trong CI
2. Tự động build Docker image
3. Deploy lên staging environment
4. Chạy integration tests
5. Deploy lên production (nếu có approval)

**Lợi ích:**
- Giảm thời gian deploy
- Giảm lỗi do deploy thủ công
- Tăng tần suất release

---

## 🏗️ Kiến trúc dự án

```
devops-cicd-demo/
├── server.js              # Ứng dụng Express.js
├── package.json           # Dependencies và scripts
├── Dockerfile             # Container configuration
├── docker-compose.yml     # Multi-container setup
├── tests/                 # Test cases
│   └── server.test.js
├── .github/
│   └── workflows/
│       └── ci-cd.yml      # CI/CD pipeline
└── README.md             # Documentation
```

---

## 🚀 Cài đặt và chạy

### Yêu cầu

- Node.js >= 18.x
- npm hoặc yarn
- Docker (tùy chọn)

### Cài đặt dependencies

```bash
npm install
```

### Chạy ứng dụng

```bash
# Development mode
npm run dev

# Production mode
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

### Chạy tests

```bash
npm test
```

---

## 🐳 Docker

### Build Docker image

```bash
docker build -t devops-demo:latest .
```

### Chạy container

```bash
docker run -p 3000:3000 devops-demo:latest
```

### Sử dụng Docker Compose

```bash
docker-compose up
```

---

## 🔧 CI/CD Pipeline

Pipeline được cấu hình trong `.github/workflows/ci-cd.yml` và bao gồm các bước:

### 1. Test Job
- ✅ Checkout code
- ✅ Setup Node.js (multiple versions)
- ✅ Install dependencies
- ✅ Run linter
- ✅ Run tests
- ✅ Upload coverage reports

### 2. Build Job
- ✅ Build Docker image
- ✅ Push image lên Docker Hub (nếu có secrets)
- ✅ Cache layers để tăng tốc build

### 3. Deploy Job
- ✅ Deploy notification
- ✅ Trong môi trường thực tế: deploy lên cloud/Kubernetes

### Kích hoạt Pipeline

Pipeline tự động chạy khi:
- Push code lên branch `main` hoặc `develop`
- Tạo Pull Request vào `main` hoặc `develop`

---

## 📡 API Endpoints

### GET /
Trả về thông tin welcome message

```json
{
  "message": "Chào mừng đến với DevOps & CI/CD Demo!",
  "version": "1.0.0",
  "status": "running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /health
Health check endpoint

```json
{
  "status": "healthy",
  "uptime": 123.456,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /api/users
Lấy danh sách users

### POST /api/users
Tạo user mới

**Body:**
```json
{
  "name": "Nguyễn Văn A",
  "email": "a@example.com"
}
```

### GET /api/users/:id
Lấy thông tin user theo ID

---

## 🧪 Testing

Dự án sử dụng **Jest** và **Supertest** để test API endpoints.

### Chạy tests

```bash
npm test
```

### Watch mode

```bash
npm run test:watch
```

---

## 📊 Workflow Diagram

```
┌─────────────┐
│   Developer │
│  Push Code  │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  GitHub Actions │
│   CI Pipeline   │
└──────┬──────────┘
       │
       ├──► Install Dependencies
       ├──► Run Linter
       ├──► Run Tests ──┐
       │                │
       │                ▼
       │         ┌──────────────┐
       │         │ Tests Pass?  │
       │         └──────┬───────┘
       │                │
       │         ┌──────▼───────┐
       │         │   Build      │
       │         │ Docker Image │
       │         └──────┬───────┘
       │                │
       │         ┌──────▼───────┐
       │         │   Deploy     │
       │         │  Application │
       │         └──────────────┘
       │
       ▼
┌─────────────┐
│  Production │
│  Environment│
└─────────────┘
```

---

## 🛠️ Công cụ và công nghệ sử dụng

- **Node.js & Express**: Backend framework
- **Jest & Supertest**: Testing framework
- **Docker**: Containerization
- **GitHub Actions**: CI/CD platform
- **Git**: Version control

---

## 📝 Best Practices

### 1. Code Quality
- ✅ Viết tests cho mọi feature
- ✅ Sử dụng linter để đảm bảo code style
- ✅ Code review trước khi merge

### 2. CI/CD
- ✅ Fail fast: dừng pipeline ngay khi có lỗi
- ✅ Parallel jobs: chạy tests song song
- ✅ Cache dependencies: tăng tốc build

### 3. Docker
- ✅ Sử dụng multi-stage builds
- ✅ Minimize image size
- ✅ Health checks
- ✅ Non-root user

### 4. Security
- ✅ Không commit secrets
- ✅ Sử dụng secrets management
- ✅ Scan dependencies vulnerabilities

---

## 🎓 Học hỏi thêm

### Tài liệu tham khảo

- [DevOps Roadmap](https://roadmap.sh/devops)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Documentation](https://docs.docker.com/)
- [CI/CD Best Practices](https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment)

### Các bước tiếp theo

1. ✅ Thiết lập monitoring (Prometheus, Grafana)
2. ✅ Infrastructure as Code (Terraform, Ansible)
3. ✅ Kubernetes deployment
4. ✅ Blue-Green deployment
5. ✅ Canary releases

---

## 👥 Nhóm thực hiện

Dự án này được tạo bởi nhóm học viên để thể hiện hiểu biết về DevOps và CI/CD.

---

## 📄 License

MIT License

---

## 🙏 Cảm ơn

Cảm ơn bạn đã xem qua dự án demo này! Nếu có câu hỏi hoặc góp ý, vui lòng tạo issue hoặc pull request.

