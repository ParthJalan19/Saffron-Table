const mongoose = require('mongoose');
const Reservation = require('../models/Reservation');
const { mockSave } = require('../utils/dbFallback');

// @desc    Create a reservation
// @route   POST /api/reservations
// @access  Public
const createReservation = async (req, res, next) => {
  try {
    const { name, phone, email, guests, date, time, occasion, specialRequest } = req.body;

    if (!name || !phone || !email || !guests || !date || !time) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (name, phone, email, guests, date, time)'
      });
    }

    const reservationData = {
      name,
      phone,
      email,
      guests: Number(guests),
      date,
      time,
      occasion: occasion || 'None',
      specialRequest: specialRequest || ''
    };

    let reservation;
    if (mongoose.connection.readyState === 1) {
      reservation = await Reservation.create(reservationData);
    } else {
      reservation = await mockSave('reservations', reservationData);
    }

    res.status(201).json({
      success: true,
      message: 'Your table has been reserved successfully.',
      data: reservation
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReservation
};
