const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

// POST route — save form data
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();
    res.status(200).json({ success: true, message: 'Message saved successfully!' });
  } catch (error) {
    console.error('Error saving contact:', error);
    res.status(500).json({ success: false, message: 'Failed to save message' });
  }
});

module.exports = router;
