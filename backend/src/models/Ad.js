const mongoose = require('mongoose');
const { AD_TYPES, AD_PLACEMENTS } = require('../utils/constants');

const adSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    link: { type: String, default: '' },
    type: {
      type: String,
      enum: Object.values(AD_TYPES),
      default: AD_TYPES.BANNER,
    },
    targetId: mongoose.Schema.Types.ObjectId,
    targetModel: String,
    placement: {
      type: String,
      enum: Object.values(AD_PLACEMENTS),
      required: true,
    },
    isActive: { type: Boolean, default: true },
    startDate: Date,
    endDate: Date,
    clicksCount: { type: Number, default: 0 },
    viewsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

adSchema.index({ placement: 1, isActive: 1 });

module.exports = mongoose.model('Ad', adSchema);
