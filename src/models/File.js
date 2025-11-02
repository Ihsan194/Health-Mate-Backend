const mongoose = require('mongoose');

const FileSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String, required: true },
  url: { type: String, required: true },
  fileType: { type: String },
  uploadedAt: { type: Date, default: Date.now },
  cloudinaryPublicId: { type: String },
  metadata: { type: Object }
});

module.exports = mongoose.model('File', FileSchema);
