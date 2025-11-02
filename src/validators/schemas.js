const Joi = require('joi');

exports.registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

exports.loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

exports.vitalSchema = Joi.object({
  type: Joi.string().required(),
  value: Joi.string().required(),
  note: Joi.string().allow('').optional(),
  recordedAt: Joi.date().optional()
});
