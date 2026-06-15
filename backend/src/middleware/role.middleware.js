const AppError = require('../utils/AppError');
const { ROLES } = require('../utils/constants');

const authorize = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('Не авторизован', 401));
  }

  if (!roles.includes(req.user.role)) {
    return next(new AppError('Нет доступа', 403));
  }

  next();
};

const adminOnly = authorize(ROLES.ADMIN);

module.exports = { authorize, adminOnly };
