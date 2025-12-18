const Request = require("../models/requests");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;
const User = require("../models/users"); // For staff validation

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer storage for Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "maintenance_requests",
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

const upload = multer({ storage });

// CREATE REQUEST
const createRequest = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

    const { title, description } = req.body;

    const newRequest = new Request({
      user: req.userData.id,
      title,
      description,
      image: req.file.path,
    });

    await newRequest.save();

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      request: newRequest,
    });
  } catch (err) {
    console.error("CREATE REQUEST ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET MY REQUESTS
const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.userData.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: requests.length ? "Requests fetched successfully" : "No requests found",
      requests,
    });
  } catch (err) {
    console.error("GET REQUESTS ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET REQUEST BY ID
const getRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findById(id)
      .populate("user", "name email")
      .populate("assignedTo", "name email");

    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    if (request.user._id.toString() !== req.userData.id && req.userData.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized to view this request" });
    }

    res.status(200).json({ success: true, message: "Request fetched successfully", request });
  } catch (err) {
    console.error("GET REQUEST ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE REQUEST
const deleteRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    if (request.user.toString() !== req.userData.id && req.userData.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized to delete this request" });
    }

    await Request.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Request deleted successfully" });
  } catch (err) {
    console.error("DELETE REQUEST ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ASSIGN REQUEST TO STAFF (ADMIN ONLY)
const AssignRequest = async (req, res) => {
  try {
    if (req.userData.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied. Admin only." });
    }

    const { staffId } = req.body;
    if (!staffId) return res.status(400).json({ success: false, message: "Staff ID is required" });

    const staffUser = await User.findById(staffId);
    if (!staffUser || staffUser.role !== "staff") {
      return res.status(400).json({ success: false, message: "Invalid staff ID" });
    }

    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { assignedTo: staffId },
      { new: true }
    )
      .populate("user", "name email")
      .populate("assignedTo", "name email");

    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    res.status(200).json({ success: true, message: "Request assigned successfully", request });
  } catch (err) {
    console.error("ASSIGN REQUEST ERROR:", err);
    res.status(500).json({ success: false, message: "Server error while assigning request" });
  }
};

// GET ASSIGNED REQUESTS (STAFF ONLY)
const getAssignedRequest = async (req, res) => {
  try {
    if (req.userData.role !== "staff") {
      return res.status(403).json({ success: false, message: "Access denied. Staff only." });
    }

    const requests = await Request.find({ assignedTo: req.userData.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: requests.length ? "Assigned requests fetched successfully" : "No assigned requests found",
      requests,
    });
  } catch (err) {
    console.error("STAFF REQUEST FETCH ERROR:", err);
    res.status(500).json({ success: false, message: "Failed to fetch assigned requests" });
  }
};

// UPDATE ASSIGNED REQUEST STATUS (STAFF ONLY)
const updateAssignedRequest = async (req, res) => {
  try {
    if (req.userData.role !== "staff") {
      return res.status(403).json({ success: false, message: "Access denied. Staff only." });
    }

    const { status } = req.body;
    if (!["pending", "in-progress", "completed"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: "Request not found" });

    if (request.assignedTo?.toString() !== req.userData.id) {
      return res.status(403).json({ success: false, message: "You are not assigned to this request" });
    }

    request.status = status;
    await request.save();

    res.status(200).json({ success: true, message: "Request status updated successfully", request });
  } catch (err) {
    console.error("STATUS UPDATE ERROR:", err);
    res.status(500).json({ success: false, message: "Failed to update request status" });
  }
};

// GET ALL REQUESTS (ADMIN ONLY)
const getAllRequest = async (req, res) => {
  try {
    if (req.userData.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied. Admin only." });
    }

    const requests = await Request.find()
      .populate("user", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, message: "All requests fetched successfully", requests });
  } catch (err) {
    console.error("ADMIN FETCH ERROR:", err);
    res.status(500).json({ success: false, message: "Failed to fetch requests" });
  }
};

module.exports = {
  upload,
  createRequest,
  getMyRequests,
  deleteRequest,
  getRequestById,
  AssignRequest,
  getAssignedRequest,
  updateAssignedRequest,
  getAllRequest,
};
