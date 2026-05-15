const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      minlength: [2, "Full name must be at least 2 characters."],
    },
    email: {
      type: String,
      required: [true, "Email address is required."],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        "Please provide a valid email address.",
      ],
    },
    description: {
      type: String,
      required: [true, "Project description is required."],
      trim: true,
      minlength: [20, "Description must be at least 20 characters."],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    // Adds updatedAt automatically alongside the custom createdAt
    timestamps: false,
    versionKey: false,
  }
);

module.exports = mongoose.model("Contact", contactSchema);
