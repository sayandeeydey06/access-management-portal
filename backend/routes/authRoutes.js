const express = require('express');
const router = express.Router();

const users = require('../data/users');
const records = require('../data/records');


// LOGIN API
router.post('/login', (req, res) => {

  const { username, password, role } = req.body;

  const user = users.find(
    u =>
      u.username === username &&
      u.password === password &&
      u.role === role
  );

  // Simulate API delay
  setTimeout(() => {

    if (user) {

      res.status(200).json({
        success: true,
        message: 'Login successful',
        user
      });

    } else {

      res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });

    }

  }, 2000);

});


// RECORDS API
router.get('/records', (req, res) => {

  // Simulate async loading delay
  setTimeout(() => {

    res.status(200).json(records);

  }, 3000);

});


module.exports = router;