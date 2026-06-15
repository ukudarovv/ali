const User = require('../models/User');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Message = require('../models/Message');
const Comment = require('../models/Comment');
const Like = require('../models/Like');
const News = require('../models/News');
const Ad = require('../models/Ad');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { ROLES } = require('../utils/constants');

exports.getUsers = asyncHandler(async (req, res) => {
  const { search, role, isBlocked, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (role) filter.role = role;
  if (isBlocked !== undefined) filter.isBlocked = isBlocked === 'true';
  if (search) filter.email = new RegExp(search, 'i');

  const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
  const total = await User.countDocuments(filter);
  const users = await User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit, 10));

  res.json({
    success: true,
    data: {
      users: users.map((u) => u.toSafeJSON()),
      pagination: { page: parseInt(page, 10), limit: parseInt(limit, 10), total, pages: Math.ceil(total / parseInt(limit, 10)) },
    },
  });
});

exports.blockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('Пользователь не найден', 404);
  if (user.role === ROLES.ADMIN) throw new AppError('Нельзя заблокировать администратора', 403);
  user.isBlocked = true;
  await user.save();
  res.json({ success: true, data: user.toSafeJSON() });
});

exports.unblockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('Пользователь не найден', 404);
  user.isBlocked = false;
  await user.save();
  res.json({ success: true, data: user.toSafeJSON() });
});

exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('Пользователь не найден', 404);
  if (user.role === ROLES.ADMIN) throw new AppError('Нельзя удалить администратора', 403);
  await Profile.deleteOne({ userId: user._id });
  await user.deleteOne();
  res.json({ success: true, message: 'Пользователь удалён' });
});

exports.getStats = asyncHandler(async (req, res) => {
  const [
    usersCount,
    applicantsCount,
    employersCount,
    projectsCount,
    messagesCount,
    commentsCount,
    likesCount,
    newsCount,
    activeAdsCount,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: ROLES.APPLICANT }),
    User.countDocuments({ role: ROLES.EMPLOYER }),
    Project.countDocuments(),
    Message.countDocuments(),
    Comment.countDocuments(),
    Like.countDocuments(),
    News.countDocuments(),
    Ad.countDocuments({ isActive: true }),
  ]);

  res.json({
    success: true,
    data: {
      usersCount,
      applicantsCount,
      employersCount,
      projectsCount,
      messagesCount,
      commentsCount,
      likesCount,
      newsCount,
      activeAdsCount,
    },
  });
});

exports.getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, data: projects });
});
