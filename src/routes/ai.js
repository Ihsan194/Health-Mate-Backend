const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { analyze } = require('../controllers/aiController');

router.post('/analyze', protect, analyze);

module.exports = router;
