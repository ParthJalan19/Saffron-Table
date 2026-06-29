const mongoose = require('mongoose');
const Contact = require('../models/Contact');
const { mockSave } = require('../utils/dbFallback');

// @desc    Submit contact form message
// @route   POST /api/contact
// @access  Public
const submitContactForm = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (name, email, subject, message)'
      });
    }

    const contactData = {
      name,
      email,
      phone: phone || '',
      subject,
      message
    };

    let contactMessage;
    if (mongoose.connection.readyState === 1) {
      contactMessage = await Contact.create(contactData);
    } else {
      contactMessage = await mockSave('contacts', contactData);
    }

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. We will get back to you shortly.',
      data: contactMessage
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContactForm
};
