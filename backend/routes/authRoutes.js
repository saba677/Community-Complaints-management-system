const express = require('express');
const router = express.Router();
const { registerResident, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerResident);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);

module.exports = router;
