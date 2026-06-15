const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    profileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Profile',
      required: true,
    },
    company: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: Date,
    isCurrent: { type: Boolean, default: false },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

experienceSchema.index({ profileId: 1 });

module.exports = mongoose.model('Experience', experienceSchema);
