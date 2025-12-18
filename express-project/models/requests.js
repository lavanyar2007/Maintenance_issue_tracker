const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    // who created the request
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    // request title
    title: {
      type: String,
      required: true,
    },

    // request description
    description: {
      type: String,
      required: true,
    },

    // image URL (Cloudinary)
    image: {
      type: String,
      required: true,
    },

    // request status
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
      assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("requests", requestSchema);
