const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const moodRoutes = require('./routes/moodRoutes');

const app = express();

/// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ★ ADD THIS INSTEAD OF app.use(cors())
app.use(cors({
  origin: "http://127.0.0.1:5500",
  credentials: true
}));

// Session setup
app.use(
  session({
    secret: 'mysecretkey', // you can change this text
    resave: false,
    saveUninitialized: false,
  })
);

// Connect MongoDB
mongoose
  .connect('mongodb://127.0.0.1:27017/serenemind')

  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('Mongo DB Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/moods', moodRoutes);

// Serving Frontend
app.use(express.static(path.join(__dirname, './public')));
app.get('/dashboard.html', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login.html'); // NOT index.html
  }
  res.sendFile(path.join(__dirname, './public/dashboard.html'));
});


// Start Server
const PORT = 3000;
const server = app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

const { Server } = require("socket.io");
const io = new Server(server);

// SOCKET CONNECTION
io.on("connection", (socket) => {
    console.log("A user connected");

    socket.on("sendMessage", (data) => {
        io.emit("receiveMessage", data);  // send message to everyone
    });

    socket.on("disconnect", () => {
        console.log("A user left");
    });
});
