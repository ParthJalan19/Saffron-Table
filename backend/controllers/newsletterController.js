const mongoose = require('mongoose');
const Newsletter = require('../models/Newsletter');
const { mockSave } = require('../utils/dbFallback');

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter
// @access  Public
const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an email address'
      });
    }

    const newsletterData = { email };

    let subscriber;
    if (mongoose.connection.readyState === 1) {
      const exists = await Newsletter.findOne({ email });
      if (exists) {
        return res.status(400).json({
          success: false,
          message: 'This email is already subscribed'
        });
      }
      subscriber = await Newsletter.create(newsletterData);
    } else {
      subscriber = await mockSave('newsletters', newsletterData);
    }

    res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to our culinary updates.',
      data: subscriber
    });
  } catch (error) {
    if (error.code === 11000 || error.message.includes('already subscribed')) {
      return res.status(400).json({
        success: false,
        message: 'This email is already subscribed'
      });
    }
    next(error);
  }
};

module.exports = {
  subscribeNewsletter
};
