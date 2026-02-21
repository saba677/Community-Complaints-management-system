const Complaint = require('../models/Complaint');

// Create Complaint (Resident)
const createComplaint = async (req, res) => {
  try {
    const { title, description, category, customCategory, priority, location } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const complaintData = {
      title,
      description,
      category,
      user: req.user._id,
      status: 'Pending'
    };

    // Add optional fields if provided
    if (customCategory) complaintData.customCategory = customCategory;
    if (priority) complaintData.priority = priority;
    if (location) complaintData.location = location;

    const complaint = await Complaint.create(complaintData);

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User's Own Complaints (Resident)
const getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id })
      .populate('staff', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Complaints (Admin)
const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate('user', 'name email')
      .populate('staff', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Assigned Complaints (Staff)
const getAssignedComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ staff: req.user._id })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Complaint Status (Staff/Admin)
const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    await complaint.save();

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Assign Complaint to Staff (Admin)
const assignComplaint = async (req, res) => {
  try {
    const { staffId } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.staff = staffId;
    complaint.status = 'In Progress';
    await complaint.save();

    const updatedComplaint = await Complaint.findById(complaint._id)
      .populate('user', 'name email')
      .populate('staff', 'name email');

    res.json(updatedComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Dashboard Statistics (Admin)
const getDashboardStats = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const pendingComplaints = await Complaint.countDocuments({ status: 'Pending' });
    const inProgressComplaints = await Complaint.countDocuments({ status: 'In Progress' });
    const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });

    res.json({
      totalComplaints,
      pendingComplaints,
      inProgressComplaints,
      resolvedComplaints
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createComplaint,
  getUserComplaints,
  getAllComplaints,
  getAssignedComplaints,
  updateComplaintStatus,
  assignComplaint,
  getDashboardStats
};
