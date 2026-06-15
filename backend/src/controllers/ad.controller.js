const Ad = require('../models/Ad');
const { getUploadedPath, deleteFile } = require('../services/file.service');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

exports.getAds = asyncHandler(async (req, res) => {
  const now = new Date();
  const filter = {
    isActive: true,
    $or: [
      { startDate: { $exists: false }, endDate: { $exists: false } },
      { startDate: { $lte: now }, endDate: { $gte: now } },
      { startDate: { $lte: now }, endDate: { $exists: false } },
      { startDate: { $exists: false }, endDate: { $gte: now } },
    ],
  };
  if (req.query.placement) filter.placement = req.query.placement;

  const ads = await Ad.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: ads });
});

exports.createAd = asyncHandler(async (req, res) => {
  const ad = await Ad.create({
    ...req.body,
    image: req.file ? getUploadedPath(req, 'ads') : '',
  });
  res.status(201).json({ success: true, data: ad });
});

exports.updateAd = asyncHandler(async (req, res) => {
  const ad = await Ad.findById(req.params.id);
  if (!ad) throw new AppError('Реклама не найдена', 404);
  Object.assign(ad, req.body);
  if (req.file) {
    if (ad.image) deleteFile(ad.image);
    ad.image = getUploadedPath(req, 'ads');
  }
  await ad.save();
  res.json({ success: true, data: ad });
});

exports.deleteAd = asyncHandler(async (req, res) => {
  const ad = await Ad.findById(req.params.id);
  if (!ad) throw new AppError('Реклама не найдена', 404);
  if (ad.image) deleteFile(ad.image);
  await ad.deleteOne();
  res.json({ success: true, message: 'Реклама удалена' });
});

exports.getAllAdsAdmin = asyncHandler(async (req, res) => {
  const ads = await Ad.find().sort({ createdAt: -1 });
  res.json({ success: true, data: ads });
});
