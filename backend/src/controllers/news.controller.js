const News = require('../models/News');
const slugify = require('../utils/slugify');
const { getUploadedPath, deleteFile } = require('../services/file.service');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const generateUniqueSlug = async (title) => {
  let base = slugify(title) || 'news';
  let slug = base;
  let counter = 1;
  while (await News.findOne({ slug })) {
    slug = `${base}-${counter++}`;
  }
  return slug;
};

exports.getNews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search } = req.query;
  const filter = { isPublished: true };
  if (search) {
    filter.$or = [
      { title: new RegExp(search, 'i') },
      { excerpt: new RegExp(search, 'i') },
    ];
  }

  const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
  const total = await News.countDocuments(filter);
  const news = await News.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit, 10))
    .populate('authorId', 'email');

  res.json({
    success: true,
    data: {
      news,
      pagination: { page: parseInt(page, 10), limit: parseInt(limit, 10), total, pages: Math.ceil(total / parseInt(limit, 10)) },
    },
  });
});

exports.getNewsBySlug = asyncHandler(async (req, res) => {
  const item = await News.findOne({ slug: req.params.slug, isPublished: true });
  if (!item) throw new AppError('Новость не найдена', 404);
  item.viewsCount += 1;
  await item.save();
  res.json({ success: true, data: item });
});

exports.createNews = asyncHandler(async (req, res) => {
  const slug = await generateUniqueSlug(req.body.title);
  const item = await News.create({
    ...req.body,
    slug,
    authorId: req.user._id,
    coverImage: req.file ? getUploadedPath(req, 'news') : '',
  });
  res.status(201).json({ success: true, data: item });
});

exports.updateNews = asyncHandler(async (req, res) => {
  const item = await News.findById(req.params.id);
  if (!item) throw new AppError('Новость не найдена', 404);

  Object.assign(item, req.body);
  if (req.body.title) item.slug = await generateUniqueSlug(req.body.title);
  if (req.file) {
    if (item.coverImage) deleteFile(item.coverImage);
    item.coverImage = getUploadedPath(req, 'news');
  }
  await item.save();
  res.json({ success: true, data: item });
});

exports.deleteNews = asyncHandler(async (req, res) => {
  const item = await News.findById(req.params.id);
  if (!item) throw new AppError('Новость не найдена', 404);
  if (item.coverImage) deleteFile(item.coverImage);
  await item.deleteOne();
  res.json({ success: true, message: 'Новость удалена' });
});

exports.getAllNewsAdmin = asyncHandler(async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.json({ success: true, data: news });
});
