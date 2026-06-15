const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Profile = require('../models/Profile');
const generateToken = require('../utils/generateToken');
const AppError = require('../utils/AppError');
const { ROLES, AUTH_PROVIDERS } = require('../utils/constants');

const register = async ({ email, password, role }) => {
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new AppError('Email уже зарегистрирован', 400);
  }

  if (![ROLES.APPLICANT, ROLES.EMPLOYER].includes(role)) {
    throw new AppError('Роль должна быть applicant или employer', 400);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    email: email.toLowerCase(),
    passwordHash,
    role,
    provider: AUTH_PROVIDERS.LOCAL,
  });

  await Profile.create({ userId: user._id });

  const token = generateToken(user._id);

  return { token, user: user.toSafeJSON() };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !user.passwordHash) {
    throw new AppError('Неверный email или пароль', 401);
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Неверный email или пароль', 401);
  }

  if (user.isBlocked) {
    throw new AppError('Аккаунт заблокирован', 403);
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = generateToken(user._id);

  return { token, user: user.toSafeJSON() };
};

module.exports = { register, login };
