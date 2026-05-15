const Contact = require("../models/Contact.model");

/* ──────────────────────────────────────────────────────────────────────────────
   POST /api/contact
   Validates input, saves the enquiry to MongoDB, returns the saved document.
────────────────────────────────────────────────────────────────────────────── */
const createContact = async (req, res) => {
  try {
    const { fullName, email, description } = req.body;

    // ── Manual presence check (before Mongoose validation) ──────────────────
    const missing = [];
    if (!fullName || String(fullName).trim().length < 2)   missing.push("fullName");
    if (!email    || String(email).trim() === "")          missing.push("email");
    if (!description || String(description).trim().length < 20) missing.push("description");

    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed. Please check all fields.",
        missing,
      });
    }

    const contact = await Contact.create({ fullName, email, description });

    return res.status(201).json({
      success: true,
      message: "Enquiry received! We'll be in touch within 24 hours.",
      data: contact,
    });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(" ") });
    }
    console.error("createContact error:", err.message);
    return res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};

/* ──────────────────────────────────────────────────────────────────────────────
   GET /api/contact/getContactInfo
   Returns all contact submissions sorted newest-first.
────────────────────────────────────────────────────────────────────────────── */
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({}).sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (err) {
    console.error("getAllContacts error:", err.message);
    return res.status(500).json({ success: false, message: "Failed to fetch contacts." });
  }
};

module.exports = { createContact, getAllContacts };
