const User = require('../models/User');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Message = require('../models/Message');
const Comment = require('../models/Comment');
const Like = require('../models/Like');
const News = require('../models/News');
const Ad = require('../models/Ad');
const asyncHandler = require('../utils/asyncHandler');
const { ROLES } = require('../utils/constants');

exports.getPublicStats = asyncHandler(async (req, res) => {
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
    Project.countDocuments({ isPublished: true }),
    Message.countDocuments(),
    Comment.countDocuments(),
    Like.countDocuments(),
    News.countDocuments({ isPublished: true }),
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
