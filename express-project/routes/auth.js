const express = require("express");
const router = express.Router();

const { registerUser, loginUser, getUsersByRole } = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware"); 

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", authMiddleware, getUsersByRole); 
module.exports = router;
