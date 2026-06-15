const express = require('express');
const { generateItinerary, downloadPDF } = require('../controllers/itineraryController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/generate', protect, generateItinerary);
router.get('/download/:tripId', protect, downloadPDF);

module.exports = router;
