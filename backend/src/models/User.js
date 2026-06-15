const mongoose = require('mongoose');
const { ROLES, AUTH_PROVIDERS } = require('../utils/constants');

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: function () {
        return this.provider === AUTH_PROVIDERS.LOCAL;
      },
    },
    role: {
      type: String,
      enum: [ROLES.APPLICANT, ROLES.EMPLOYER, ROLES.ADMIN],
      required: true,
    },
    provider: {
      type: String,
      enum: Object.values(AUTH_PROVIDERS),
      default: AUTH_PROVIDERS.LOCAL,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    lastLoginAt: Date,
  },
  { timestamps: true }
);

userSchema.index({ role: 1 });
userSchema.index({ isBlocked: 1 });

userSchema.methods.toSafeJSON = function () {
  return {
    id: this._id.toString(),
    email: this.email,
    role: this.role,
    provider: this.provider,
    isBlocked: this.isBlocked,
    lastLoginAt: this.lastLoginAt,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

module.exports = mongoose.model('User', userSchema);
