const multer = require('multer');
const path = require('path');
const fs = require('fs');
const env = require('../config/env');
const AppError = require('../utils/AppError');

const uploadsRoot = path.join(__dirname, '..', '..', env.uploadsPath);

const ensureDir = (subdir) => {
  const dir = path.join(uploadsRoot, subdir);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
};

const imageFilter = (req, file, cb) => {
  const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) {
    cb(null, true);
  } else {
    cb(new AppError('Разрешены только jpg, jpeg, png, webp', 400));
  }
};

const pdfFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === '.pdf') {
    cb(null, true);
  } else {
    cb(new AppError('Разрешён только PDF', 400));
  }
};

const createStorage = (subdir) => multer.diskStorage({
  destination: (req, file, cb) => cb(null, ensureDir(subdir)),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const imageUpload = (subdir, fieldName, maxCount = 1) => multer({
  storage: createStorage(subdir),
  limits: { fileSize: env.maxFileSize },
  fileFilter: imageFilter,
}).single(fieldName);

const multiImageUpload = (subdir, fieldName, maxCount = 5) => multer({
  storage: createStorage(subdir),
  limits: { fileSize: env.maxFileSize },
  fileFilter: imageFilter,
}).array(fieldName, maxCount);

const pdfUpload = (fieldName) => multer({
  storage: createStorage('resumes'),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: pdfFilter,
}).single(fieldName);

const handleUpload = (uploadFn) => (req, res, next) => {
  uploadFn(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return next(new AppError(err.code === 'LIMIT_FILE_SIZE' ? 'Файл слишком большой' : err.message, 400));
    }
    if (err) return next(err);
    next();
  });
};

module.exports = {
  uploadAvatar: handleUpload(imageUpload('avatars', 'avatar')),
  uploadBanner: handleUpload(imageUpload('banners', 'banner')),
  uploadResume: handleUpload(pdfUpload('resume')),
  uploadCertificate: handleUpload(imageUpload('certificates', 'image')),
  uploadScreenshots: handleUpload(multiImageUpload('projects', 'screenshots', 5)),
  uploadNewsCover: handleUpload(imageUpload('news', 'cover')),
  uploadAdImage: handleUpload(imageUpload('ads', 'image')),
};
