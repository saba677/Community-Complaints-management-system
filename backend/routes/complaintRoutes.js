const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getUserComplaints,
  updateComplaintStatus
} = require('../controllers/complaintController');
const { protect, resident, staff } = require('../middleware/authMiddleware');

router.post('/', protect, resident, createComplaint);
router.get('/my-complaints', protect, resident, getUserComplaints);
router.put('/:id/status', protect, staff, updateComplaintStatus);

module.exports = router;
