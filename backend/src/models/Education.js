const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    profileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Profile',
      required: true,
    },
    institution: { type: String, required: true, trim: true },
    specialty: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: Date,
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

educationSchema.index({ profileId: 1 });

module.exports = mongoose.model('Education', educationSchema);
