const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  purpose: String,
  technology: String,
  challenges: String,
  outcome: String,
  members: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);