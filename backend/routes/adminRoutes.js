const express = require('express');
const router = express.Router();
const { createStaff, getAllStaff, deleteStaff } = require('../controllers/staffController');
const {
  getAllComplaints,
  assignComplaint,
  getDashboardStats
} = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/staff', protect, admin, createStaff);
router.get('/staff', protect, admin, getAllStaff);
router.delete('/staff/:id', protect, admin, deleteStaff);
router.get('/complaints', protect, admin, getAllComplaints);
router.put('/complaints/:id/assign', protect, admin, assignComplaint);
router.get('/dashboard-stats', protect, admin, getDashboardStats);

module.exports = router;
