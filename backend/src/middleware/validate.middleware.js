const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const errors = [];

  for (const [field, rules] of Object.entries(schema)) {
    const value = req.body[field];

    if (rules.required && (value === undefined || value === null || value === '')) {
      errors.push(`Поле "${field}" обязательно`);
      continue;
    }

    if (value !== undefined && value !== null && value !== '') {
      if (rules.minLength && String(value).length < rules.minLength) {
        errors.push(`Поле "${field}" минимум ${rules.minLength} символов`);
      }
      if (rules.enum && !rules.enum.includes(value)) {
        errors.push(`Поле "${field}" должно быть одним из: ${rules.enum.join(', ')}`);
      }
      if (rules.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errors.push(`Поле "${field}" должно быть email`);
      }
    }
  }

  if (errors.length) {
    return next(new AppError(errors.join('. '), 400));
  }

  next();
};

module.exports = validate;
