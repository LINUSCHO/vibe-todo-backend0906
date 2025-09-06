const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todoRouter = require('./routers/todoRouter');
require('dotenv').config({ path: './config.env' });

const app = express();
const PORT = process.env.PORT || 5001;

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todoapp';

// CORS 설정
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// JSON 파싱 미들웨어
app.use(express.json());

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('연결 성공');

    // 기본 라우트
    app.get('/', (req, res) => {
      res.json({ message: 'Todo API Server is running' });
    });

    // Todo 라우터 사용
    app.use('/api/todos', todoRouter);

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server listening on http://0.0.0.0:${PORT}`);
      console.log(`Server also accessible at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB 연결 실패:', error.message);
    process.exit(1);
  }
}

startServer();

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  process.exit(0);
});