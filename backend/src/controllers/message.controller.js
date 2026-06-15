const Dialog = require('../models/Dialog');
const Message = require('../models/Message');
const Profile = require('../models/Profile');
const { createNotification } = require('../services/notification.service');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { NOTIFICATION_TYPES } = require('../utils/constants');

const findOrCreateDialog = async (userId1, userId2) => {
  let dialog = await Dialog.findOne({
    participants: { $all: [userId1, userId2], $size: 2 },
  });
  if (!dialog) {
    dialog = await Dialog.create({ participants: [userId1, userId2] });
  }
  return dialog;
};

exports.getDialogs = asyncHandler(async (req, res) => {
  const dialogs = await Dialog.find({ participants: req.user._id })
    .sort({ lastMessageAt: -1 });

  const enriched = await Promise.all(
    dialogs.map(async (dialog) => {
      const otherId = dialog.participants.find((p) => !p.equals(req.user._id));
      const profile = await Profile.findOne({ userId: otherId });
      const unread = await Message.countDocuments({
        dialogId: dialog._id,
        receiverId: req.user._id,
        isRead: false,
      });
      return { ...dialog.toObject(), otherUser: profile, unreadCount: unread };
    })
  );

  res.json({ success: true, data: enriched });
});

exports.getMessages = asyncHandler(async (req, res) => {
  const dialog = await Dialog.findById(req.params.id);
  if (!dialog || !dialog.participants.some((p) => p.equals(req.user._id))) {
    throw new AppError('Диалог не найден', 404);
  }

  const messages = await Message.find({ dialogId: dialog._id }).sort({ createdAt: 1 });
  res.json({ success: true, data: messages });
});

exports.sendMessage = asyncHandler(async (req, res) => {
  const { receiverId, text } = req.body;
  if (!receiverId || !text) throw new AppError('receiverId и text обязательны', 400);
  if (req.user._id.equals(receiverId)) throw new AppError('Нельзя написать самому себе', 400);

  const dialog = await findOrCreateDialog(req.user._id, receiverId);
  const message = await Message.create({
    dialogId: dialog._id,
    senderId: req.user._id,
    receiverId,
    text,
  });

  dialog.lastMessage = text;
  dialog.lastMessageAt = new Date();
  await dialog.save();

  await createNotification({
    userId: receiverId,
    type: NOTIFICATION_TYPES.MESSAGE,
    title: 'Новое сообщение',
    text: text.substring(0, 100),
    relatedId: dialog._id,
    relatedModel: 'Dialog',
  });

  res.status(201).json({ success: true, data: message });
});

exports.markAsRead = asyncHandler(async (req, res) => {
  const dialog = await Dialog.findById(req.params.id);
  if (!dialog || !dialog.participants.some((p) => p.equals(req.user._id))) {
    throw new AppError('Диалог не найден', 404);
  }

  await Message.updateMany(
    { dialogId: dialog._id, receiverId: req.user._id, isRead: false },
    { isRead: true }
  );

  res.json({ success: true, message: 'Сообщения прочитаны' });
});
