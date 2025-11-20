const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import all 3 models
// Make sure you have these files in BackEnd/models/
const Contact = require('./models/contact');
const Project = require('./models/Project');
const Blog = require('./models/Blog');

const app = express();
const port = 3000;

// --- MIDDLEWARE ---
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- MONGODB CONNECTION ---
const dbURI = 'mongodb://127.0.0.1:27017/drone_team';
mongoose.connect(dbURI)
  .then(() => console.log('MongoDB Connected: 127.0.0.1'))
  .catch(err => console.error('MongoDB Connection Error:', err));


// --- API ROUTES ---

// 1. CONTACT FORM ROUTE
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.status(200).json({ message: 'Message submitted successfully!' });
  } catch (error) {
    console.error('Error saving contact form:', error);
    // THIS LINE IS NOW FIXED
    res.status(500).json({ error: 'Server error. Please try again later.' });
  }
});

// 2. PROJECTS ROUTE
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ created_at: -1 });
    res.json(projects);
  } catch (err) {
    console.error('Error fetching projects:', err);
    res.status(500).json({ error: 'Error fetching projects' });
  }
});

// 3. BLOG POSTS ROUTE
app.get('/api/blog', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ created_at: -1 });
    res.json(blogs);
  } catch (err) {
    console.error('Error fetching blog posts:', err);
    res.status(500).json({ error: 'Error fetching blog posts' });
  }
});

// --- START THE SERVER ---
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});