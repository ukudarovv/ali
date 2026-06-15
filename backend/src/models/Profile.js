const mongoose = require('mongoose');
const { JOB_STATUS } = require('../utils/constants');

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    username: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      lowercase: true,
    },
    firstName: { type: String, trim: true, default: '' },
    lastName: { type: String, trim: true, default: '' },
    profession: { type: String, trim: true, default: '' },
    shortDescription: { type: String, default: '' },
    about: { type: String, default: '' },
    country: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    avatar: { type: String, default: '' },
    banner: { type: String, default: '' },
    jobStatus: {
      type: String,
      enum: Object.values(JOB_STATUS),
      default: JOB_STATUS.OPEN,
    },
    resumePdf: { type: String, default: '' },
    contacts: {
      email: { type: String, default: '' },
      telegram: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
      phone: { type: String, default: '' },
    },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      telegram: { type: String, default: '' },
      instagram: { type: String, default: '' },
      twitter: { type: String, default: '' },
    },
    viewsCount: { type: Number, default: 0 },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

profileSchema.index({ profession: 'text', firstName: 'text', lastName: 'text' });
profileSchema.index({ country: 1 });
profileSchema.index({ city: 1 });
profileSchema.index({ jobStatus: 1 });

module.exports = mongoose.model('Profile', profileSchema);
