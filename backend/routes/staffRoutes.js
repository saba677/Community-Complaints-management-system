const express = require('express');
const router = express.Router();
const { getAssignedComplaints } = require('../controllers/complaintController');
const { protect, staff } = require('../middleware/authMiddleware');

router.get('/assigned-complaints', protect, staff, getAssignedComplaints);

module.exports = router;
