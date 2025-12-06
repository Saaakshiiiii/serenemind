const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const router = express.Router();

/* ========================= REGISTER ========================== */
router.post("/login", async (req, res) => {
  try {
     const { email, password } = req.body;
     const user = await User.findOne({ email });

     if (!user) return res.status(400).json({ message: "Invalid credentials" });

     const isMatch = await bcrypt.compare(password, user.password);
     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

     req.session.userId = user._id;
     res.json({ message: "Login successful" });

  } catch (err) {
     res.status(500).json({ message: "Server error" });
  }
});


/* ========================== LOGIN =========================== */

router.post("/login", async (req, res) => {
  try {
     const { email, password } = req.body;

     const user = await User.findOne({ email });
     if (!user) return res.json({ success: false, message: "Invalid credentials" });

     const isMatch = await bcrypt.compare(password, user.password);
     if (!isMatch) return res.json({ success: false, message: "Invalid credentials" });

     req.session.userId = user._id;

     // SEND JSON RESPONSE — NOT redirect
     return res.json({ success: true, redirect: "/dashboard.html" });

  } catch (err) {
     console.error(err);
     res.json({ success: false, message: "Server error" });
  }
});


/* ====================== CHECK LOGIN ======================== */

router.get('/me', (req, res) => {
  if (!req.session.userId) {
    return res.json({ loggedIn: false });
  }
  res.json({ loggedIn: true });
});

/* ======================= LOGOUT =========================== */

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});

module.exports = router;
return res.json({
   success: true,
return res.json({ success: true });
});
