const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a news title'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
  },
  content: {
    type: String,
    required: [true, 'Please provide news content'],
  },
  summary: {
    type: String,
    required: [true, 'Please provide a news summary'],
    maxlength: [300, 'Summary cannot exceed 300 characters'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['Technology', 'Sports', 'Politics', 'Business', 'Entertainment', 'Health', 'Science', 'Other'],
    default: 'Other',
  },
  image: {
    type: String,
    default: '',
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  authorName: {
    type: String,
    required: true,
  },
  views: {
    type: Number,
    default: 0,
  },
  isPublished: {
    type: Boolean,
    default: true,
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update updatedAt before saving
newsSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better search performance
newsSchema.index({ title: 'text', content: 'text' });
newsSchema.index({ category: 1 });
newsSchema.index({ publishedAt: -1 });

module.exports = mongoose.model('News', newsSchema);
