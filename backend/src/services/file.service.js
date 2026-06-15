const path = require('path');
const fs = require('fs');
const env = require('../config/env');

const uploadsRoot = path.join(__dirname, '..', '..', env.uploadsPath);

const getFileUrl = (subdir, filename) => {
  if (!filename) return '';
  return `/uploads/${subdir}/${filename}`;
};

const deleteFile = (filePath) => {
  if (!filePath) return;
  const fullPath = filePath.startsWith('/uploads')
    ? path.join(__dirname, '..', '..', filePath.replace(/^\//, ''))
    : filePath;
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
};

const getUploadedPath = (req, subdir) => {
  if (!req.file) return '';
  return getFileUrl(subdir, req.file.filename);
};

const getUploadedPaths = (req, subdir) => {
  if (!req.files || !req.files.length) return [];
  return req.files.map((f) => getFileUrl(subdir, f.filename));
};

module.exports = { getFileUrl, deleteFile, getUploadedPath, getUploadedPaths, uploadsRoot };
