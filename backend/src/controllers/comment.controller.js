const Comment = require('../models/Comment');
const Project = require('../models/Project');
const Profile = require('../models/Profile');
const { createNotification } = require('../services/notification.service');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { ROLES, NOTIFICATION_TYPES } = require('../utils/constants');

exports.getComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ projectId: req.params.id, parentCommentId: null })
    .sort({ createdAt: -1 });

  const enriched = await Promise.all(
    comments.map(async (comment) => {
      const profile = await Profile.findOne({ userId: comment.userId });
      const replies = await Comment.find({ parentCommentId: comment._id }).sort({ createdAt: 1 });
      const repliesEnriched = await Promise.all(
        replies.map(async (reply) => {
          const replyProfile = await Profile.findOne({ userId: reply.userId });
          return {
            ...reply.toObject(),
            text: reply.isDeleted ? 'Комментарий удалён' : reply.text,
            author: replyProfile,
          };
        })
      );
      return {
        ...comment.toObject(),
        text: comment.isDeleted ? 'Комментарий удалён' : comment.text,
        author: profile,
        replies: repliesEnriched,
      };
    })
  );

  res.json({ success: true, data: enriched });
});

exports.addComment = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw new AppError('Проект не найден', 404);

  const comment = await Comment.create({
    projectId: project._id,
    userId: req.user._id,
    text: req.body.text,
    parentCommentId: req.body.parentCommentId || null,
  });

  project.commentsCount += 1;
  await project.save();

  const notifyUserId = req.body.parentCommentId
    ? (await Comment.findById(req.body.parentCommentId))?.userId
    : project.authorId;

  if (notifyUserId && !req.user._id.equals(notifyUserId)) {
    await createNotification({
      userId: notifyUserId,
      type: NOTIFICATION_TYPES.COMMENT,
      title: req.body.parentCommentId ? 'Ответ на комментарий' : 'Новый комментарий',
      text: req.body.text.substring(0, 100),
      relatedId: project._id,
      relatedModel: 'Project',
    });
  }

  const profile = await Profile.findOne({ userId: req.user._id });
  res.status(201).json({ success: true, data: { ...comment.toObject(), author: profile } });
});

exports.deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new AppError('Комментарий не найден', 404);

  const isOwner = req.user._id.equals(comment.userId);
  const isAdmin = req.user.role === ROLES.ADMIN;
  if (!isOwner && !isAdmin) throw new AppError('Нет доступа', 403);

  comment.isDeleted = true;
  comment.text = 'Комментарий удалён';
  await comment.save();

  res.json({ success: true, message: 'Комментарий удалён' });
});
