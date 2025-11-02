const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createVital, getVitals } = require('../controllers/vitalsController');
const validate = require('../middleware/validate');
const schemas = require('../validators/schemas');

router.post('/', protect, validate(schemas.vitalSchema), createVital);
router.get('/', protect, getVitals);

module.exports = router;
