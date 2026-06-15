const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    profileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Profile',
      required: true,
    },
    name: { type: String, required: true, trim: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

skillSchema.index({ profileId: 1 });
skillSchema.index({ name: 1 });

module.exports = mongoose.model('Skill', skillSchema);
