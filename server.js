require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/auth');
const fileRoutes = require('./src/routes/files');
const vitalsRoutes = require('./src/routes/vitals');
const aiRoutes = require('./src/routes/ai');
const { errorHandler } = require('./src/middleware/errorHandler');
const rateLimiter = require('./src/middleware/rateLimiter');
const logger = require('./src/utils/logger');

const app = express();

// Middleware
app.use(helmet());
app.use(express.json({ limit: '12mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(rateLimiter);

// Connect DB
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/vitals', vitalsRoutes);
app.use('/api/ai', aiRoutes);

// Health
app.get('/api/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// Error handler
app.use(errorHandler);

// Start
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
  console.log(`Server running on port ${PORT}`);
});
 