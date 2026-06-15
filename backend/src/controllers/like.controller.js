const Like = require('../models/Like');
const Project = require('../models/Project');
const { createNotification } = require('../services/notification.service');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { NOTIFICATION_TYPES } = require('../utils/constants');

exports.likeProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw new AppError('Проект не найден', 404);

  const existing = await Like.findOne({ userId: req.user._id, projectId: project._id });
  if (existing) throw new AppError('Лайк уже поставлен', 400);

  await Like.create({ userId: req.user._id, projectId: project._id });
  project.likesCount += 1;
  await project.save();

  if (!req.user._id.equals(project.authorId)) {
    await createNotification({
      userId: project.authorId,
      type: NOTIFICATION_TYPES.LIKE,
      title: 'Новый лайк',
      text: `Ваш проект "${project.title}" понравился`,
      relatedId: project._id,
      relatedModel: 'Project',
    });
  }

  res.json({ success: true, data: { likesCount: project.likesCount } });
});

exports.unlikeProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw new AppError('Проект не найден', 404);

  const like = await Like.findOneAndDelete({ userId: req.user._id, projectId: project._id });
  if (!like) throw new AppError('Лайк не найден', 404);

  project.likesCount = Math.max(0, project.likesCount - 1);
  await project.save();

  res.json({ success: true, data: { likesCount: project.likesCount } });
});

exports.checkLike = asyncHandler(async (req, res) => {
  const like = await Like.findOne({ userId: req.user._id, projectId: req.params.id });
  res.json({ success: true, data: { liked: !!like } });
});
