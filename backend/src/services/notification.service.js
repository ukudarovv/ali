const Notification = require('../models/Notification');

const createNotification = async ({ userId, type, title, text, relatedId, relatedModel }) => {
  if (!userId) return null;
  return Notification.create({
    userId,
    type,
    title,
    text,
    relatedId,
    relatedModel,
  });
};

module.exports = { createNotification };
