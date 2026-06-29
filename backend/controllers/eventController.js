const mongoose = require('mongoose');
const EventInquiry = require('../models/EventInquiry');
const { mockSave } = require('../utils/dbFallback');

// @desc    Submit event inquiry
// @route   POST /api/events
// @access  Public
const submitEventInquiry = async (req, res, next) => {
  try {
    const { name, email, phone, eventType, guests, date, requirements } = req.body;

    if (!name || !email || !phone || !eventType || !guests || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (name, email, phone, eventType, guests, date)'
      });
    }

    const eventData = {
      name,
      email,
      phone,
      eventType,
      guests: Number(guests),
      date,
      requirements: requirements || ''
    };

    let eventInquiry;
    if (mongoose.connection.readyState === 1) {
      eventInquiry = await EventInquiry.create(eventData);
    } else {
      eventInquiry = await mockSave('events', eventData);
    }

    res.status(201).json({
      success: true,
      message: 'Your event inquiry has been received. Our event coordinator will contact you shortly.',
      data: eventInquiry
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitEventInquiry
};
