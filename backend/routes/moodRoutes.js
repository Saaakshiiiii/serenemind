const express = require('express');
const Mood = require('../models/Mood');

const router = express.Router();

function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'You must login first' });
  }
  next();
}

// Add mood
router.post('/', requireLogin, async (req, res) => {
  try {
    const { mood, note } = req.body;

    const newMood = new Mood({
      userId: req.session.userId,
      mood,
      note
    });

    await newMood.save();
    res.status(201).json({ message: 'Mood saved successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Mood History
router.get('/history', requireLogin, async (req, res) => {
  try {
    const moods = await Mood.find({ userId: req.session.userId }).sort({ date: -1 });
    res.json(moods);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Mood Stats for Charts
router.get("/stats", async (req, res) => {
  try {
    const stats = await Mood.aggregate([
      { $group: { _id: "$mood", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

module.exports = router;
