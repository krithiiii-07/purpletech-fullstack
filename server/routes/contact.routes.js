const express = require("express");
const router = express.Router();
const { createContact, getAllContacts } = require("../controllers/contact.controller");

// POST /api/contact          — save a new enquiry
router.post("/", createContact);

// GET  /api/contact/getContactInfo  — fetch all enquiries (admin view)
router.get("/getContactInfo", getAllContacts);

module.exports = router;
