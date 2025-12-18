const express = require("express");
const router = express.Router();
const {
  upload,
  createRequest,
  getMyRequests,
  deleteRequest,
  getRequestById,
  AssignRequest,
  getAssignedRequest,
  updateAssignedRequest,
  getAllRequest,
} = require("../controllers/requestsController");
const authMiddleware = require("../middlewares/authMiddleware");

// CREATE REQUEST
router.post("/", authMiddleware, upload.single("image"), createRequest);

// GET MY REQUESTS
router.get("/", authMiddleware, getMyRequests);

// ASSIGN REQUEST (ADMIN)
router.put("/assign/:id", authMiddleware, AssignRequest);

// UPDATE ASSIGNED REQUEST STATUS (STAFF)
router.put("/update/:id", authMiddleware, updateAssignedRequest);

// GET ASSIGNED REQUESTS (STAFF)
router.get("/assigned", authMiddleware, getAssignedRequest);

// GET ALL REQUESTS (ADMIN)
router.get("/all", authMiddleware, getAllRequest);

// GET REQUEST BY ID
router.get("/:id", authMiddleware, getRequestById);

// DELETE REQUEST
router.delete("/:id", authMiddleware, deleteRequest);

module.exports = router;
