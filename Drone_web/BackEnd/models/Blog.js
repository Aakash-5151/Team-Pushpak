const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Blog', BlogSchema);