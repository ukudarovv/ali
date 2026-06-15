const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const path = require('path');
const env = require('./config/env');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const authRoutes = require('./routes/auth.routes');
const profileRoutes = require('./routes/profile.routes');
const skillRoutes = require('./routes/skill.routes');
const commentRoutes = require('./routes/comment.routes');
const dialogRoutes = require('./routes/message.routes');
const messagesRoutes = require('./routes/messages.routes');
const notificationRoutes = require('./routes/notification.routes');
const newsRoutes = require('./routes/news.routes');
const adRoutes = require('./routes/ad.routes');
const adminRoutes = require('./routes/admin.routes');
const statsController = require('./controllers/stats.controller');

const app = express();

app.use(cors({
  origin: env.clientUrl,
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const uploadsDir = path.join(__dirname, '..', env.uploadsPath);
app.use('/uploads', express.static(uploadsDir));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio Platform API is running',
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: env.nodeEnv,
    },
  });
});

app.get('/api/stats', statsController.getPublicStats);

app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes.skillsRouter);
app.use('/api/experiences', skillRoutes.experiencesRouter);
app.use('/api/education', skillRoutes.educationRouter);
app.use('/api/certificates', skillRoutes.certificatesRouter);
app.use('/api/saved-candidates', skillRoutes.savedRouter);
app.use('/api/projects', require('./routes/project.routes'));
app.use('/api/comments', commentRoutes);
app.use('/api/dialogs', dialogRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/ads', adRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
