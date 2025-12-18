require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer"); // ✅ ADD THIS
const app = express();

const createDb = require("./config/db");
createDb();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// routes
const authRouter = require("./routes/auth");
const requestsRouter = require("./routes/requests");

app.use("/auth", authRouter);
app.use("/requests", requestsRouter);

app.get("/", (req, res) => {
  res.json({ message: "Hello Express" });
});

// ✅ ERROR HANDLER (MUST BE HERE)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ success: false, message: err.message });
  }
  if (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
  next();
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});
