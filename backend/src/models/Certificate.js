const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    profileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Profile',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    receivedDate: Date,
  },
  { timestamps: true }
);

certificateSchema.index({ profileId: 1 });

module.exports = mongoose.model('Certificate', certificateSchema);
