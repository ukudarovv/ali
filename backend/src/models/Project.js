const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    screenshots: [{ type: String }],
    websiteUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    technologies: [{ type: String, trim: true }],
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
    viewsCount: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    isPromoted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

projectSchema.index({ authorId: 1 });
projectSchema.index({ title: 'text', description: 'text' });
projectSchema.index({ technologies: 1 });
projectSchema.index({ likesCount: -1 });
projectSchema.index({ commentsCount: -1 });
projectSchema.index({ createdAt: -1 });
projectSchema.index({ isPublished: 1 });
projectSchema.index({ isPromoted: 1 });

module.exports = mongoose.model('Project', projectSchema);
