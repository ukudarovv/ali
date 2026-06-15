const mongoose = require('mongoose');

const dialogSchema = new mongoose.Schema(
  {
    participants: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
    lastMessage: { type: String, default: '' },
    lastMessageAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

dialogSchema.index({ participants: 1 });
dialogSchema.index({ lastMessageAt: -1 });

module.exports = mongoose.model('Dialog', dialogSchema);
