const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Chào mừng đến với DevOps & CI/CD Demo!',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/users', (req, res) => {
  res.json({
    users: [
      { id: 1, name: 'Nguyễn Văn A', email: 'a@example.com' },
      { id: 2, name: 'Trần Thị B', email: 'b@example.com' },
      { id: 3, name: 'Lê Văn C', email: 'c@example.com' }
    ]
  });
});

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      error: 'Thiếu thông tin name hoặc email'
    });
  }

  res.status(201).json({
    message: 'Tạo user thành công',
    user: {
      id: Date.now(),
      name,
      email
    }
  });
});

app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const user = {
    id: parseInt(id),
    name: 'Nguyễn Văn A',
    email: 'a@example.com'
  };

  res.json({ user });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Có lỗi xảy ra trên server!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Không tìm thấy route này!'
  });
});

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    console.log(`📅 Khởi động lúc: ${new Date().toISOString()}`);
  });
}

module.exports = app;

