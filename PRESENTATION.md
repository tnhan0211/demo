# 📊 Slide trình bày về DevOps & CI/CD Demo

## Slide 1: Giới thiệu
- **Tiêu đề**: DevOps & CI/CD Demo Project
- **Mục tiêu**: Thể hiện hiểu biết về DevOps và CI/CD thông qua dự án thực tế
- **Công nghệ**: Node.js, Express, Docker, GitHub Actions

---

## Slide 2: DevOps là gì?
- **Định nghĩa**: Kết hợp Development + Operations
- **Nguyên tắc**:
  - Collaboration (Hợp tác)
  - Automation (Tự động hóa)
  - Continuous Integration
  - Continuous Deployment
  - Monitoring
  - Infrastructure as Code
- **Lợi ích**: Giảm thời gian release, tăng chất lượng, giảm lỗi

---

## Slide 3: CI/CD là gì?
### Continuous Integration (CI)
- Tự động tích hợp code từ nhiều developers
- Quy trình: Push → Build → Test → Report
- Lợi ích: Phát hiện lỗi sớm, đảm bảo chất lượng

### Continuous Deployment (CD)
- Tự động deploy code lên production
- Quy trình: CI Pass → Build Image → Deploy
- Lợi ích: Giảm thời gian deploy, tăng tần suất release

---

## Slide 4: Kiến trúc dự án
```
┌─────────────┐
│   Express   │
│   Server    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Docker    │
│  Container  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   GitHub    │
│   Actions   │
│   Pipeline  │
└─────────────┘
```

---

## Slide 5: CI/CD Pipeline
### 3 Jobs chính:

1. **Test Job**
   - Install dependencies
   - Run linter
   - Run tests (Jest)
   - Upload coverage

2. **Build Job**
   - Build Docker image
   - Push to Docker Hub
   - Cache layers

3. **Deploy Job**
   - Deploy notification
   - (Trong thực tế: deploy lên cloud)

---

## Slide 6: Demo thực tế
### Các bước demo:

1. **Chạy ứng dụng local**
   ```bash
   npm install
   npm start
   ```

2. **Test API endpoints**
   - GET / → Welcome message
   - GET /health → Health check
   - GET /api/users → List users
   - POST /api/users → Create user

3. **Chạy tests**
   ```bash
   npm test
   ```

4. **Docker**
   ```bash
   docker build -t devops-demo .
   docker run -p 3000:3000 devops-demo
   ```

5. **CI/CD Pipeline**
   - Show GitHub Actions workflow
   - Explain các jobs
   - Show logs và kết quả

---

## Slide 7: Kết quả đạt được
- ✅ Ứng dụng web hoàn chỉnh với Express.js
- ✅ Test coverage đầy đủ
- ✅ Docker containerization
- ✅ CI/CD pipeline tự động
- ✅ Documentation chi tiết

---

## Slide 8: Bài học rút ra
- **DevOps** không chỉ là công cụ, mà là văn hóa làm việc
- **CI/CD** giúp phát triển nhanh và an toàn hơn
- **Automation** là chìa khóa của DevOps
- **Testing** là bắt buộc trong quy trình CI/CD

---

## Slide 9: Hướng phát triển
- Monitoring với Prometheus & Grafana
- Infrastructure as Code với Terraform
- Kubernetes deployment
- Blue-Green deployment
- Canary releases

---

## Slide 10: Q&A
- Cảm ơn mọi người đã lắng nghe!
- Câu hỏi?

---

## Tips cho bài thuyết trình:

1. **Chuẩn bị demo trước**: Test mọi thứ trước khi trình bày
2. **Giải thích rõ ràng**: Đảm bảo mọi người hiểu từng bước
3. **Show code**: Trình chiếu các file quan trọng
4. **Live demo**: Chạy ứng dụng và pipeline trực tiếp
5. **Q&A**: Dành thời gian cho câu hỏi

