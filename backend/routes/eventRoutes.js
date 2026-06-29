const express = require('express');
const router = express.Router();
const { submitEventInquiry } = require('../controllers/eventController');

router.post('/', submitEventInquiry);

module.exports = router;
