const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');

exports.register = asyncHandler(async (req, res) => {
  const { token, user } = await authService.register(req.body);
  res.status(201).json({ success: true, token, user });
});

exports.login = asyncHandler(async (req, res) => {
  const { token, user } = await authService.login(req.body);
  res.json({ success: true, token, user });
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user.toSafeJSON() });
});

exports.logout = asyncHandler(async (req, res) => {
  res.json({ success: true, message: 'Выход выполнен' });
});
