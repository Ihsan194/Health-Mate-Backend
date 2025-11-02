const mongoose = require('mongoose');

const AiInsightSchema = new mongoose.Schema({
  file: { type: mongoose.Schema.Types.ObjectId, ref: 'File' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  summary: { type: String },
  romanUrdu: { type: String },
  highlights: { type: Array, default: [] },
  recommendedQuestions: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AiInsight', AiInsightSchema);
