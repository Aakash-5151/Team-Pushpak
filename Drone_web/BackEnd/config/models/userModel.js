const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String, // For example, from a contact form
});

module.exports = mongoose.model("User", userSchema);
