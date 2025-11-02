const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const validate = require('../middleware/validate');
const schemas = require('../validators/schemas');

router.post('/register', validate(schemas.registerSchema), register);
router.post('/login', validate(schemas.loginSchema), login);

module.exports = router;
