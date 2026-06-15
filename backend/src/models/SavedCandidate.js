const mongoose = require('mongoose');

const savedCandidateSchema = new mongoose.Schema(
  {
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    note: { type: String, default: '' },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

savedCandidateSchema.index({ employerId: 1, applicantId: 1 }, { unique: true });

module.exports = mongoose.model('SavedCandidate', savedCandidateSchema);
