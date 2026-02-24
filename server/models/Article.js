const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  summary: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isBreaking: {
    type: Boolean,
    default: false
  },
  author: {
    type: String,
    default: 'సూర్య న్యూస్'
  },
  publishedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

articleSchema.pre('save', function() {
  if (!this.slug) {
    this.slug = this.title
      .replace(/[^\w\s\u0C00-\u0C7F]/g, '')
      .replace(/\s+/g, '-')
      .toLowerCase()
      + '-' + Date.now();
  }
});

module.exports = mongoose.model('Article', articleSchema);
