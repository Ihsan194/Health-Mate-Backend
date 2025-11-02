const File = require('../models/File');
const AiInsight = require('../models/AiInsight');
const cloudinary = require('../utils/cloudinary');
const { geminiAnalyze } = require('../utils/geminiClient');
const sanitizeHtml = require('sanitize-html');
const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// upload handler uses multer middleware in route
exports.uploadFile = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file provided' });

    // sanitize filename
    const filename = sanitizeHtml(req.file.originalname);

    // cloudinary upload
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: 'auto',
      folder: `healthmate/${req.user._id}`
    });

    const file = await File.create({
      owner: req.user._id,
      filename,
      url: result.secure_url,
      fileType: req.file.mimetype,
      uploadedAt: Date.now(),
      cloudinaryPublicId: result.public_id,
      metadata: result
    });

    // AI analysis (synchronous for now). Consider background job for long files.
    const aiRes = await geminiAnalyze(file.url);

    const insight = await AiInsight.create({
      file: file._id,
      owner: req.user._id,
      summary: aiRes.summary,
      romanUrdu: aiRes.romanUrdu,
      highlights: aiRes.highlights || [],
      recommendedQuestions: aiRes.recommendedQuestions || []
    });

    // Send email notification (non-blocking best practice — but we'll await for simplicity)
    if (req.user && req.user.email && process.env.EMAIL_USER) {
      try {
        await transporter.sendMail({
          from: process.env.EMAIL_FROM,
          to: req.user.email,
          subject: 'Your report is processed — HealthMate',
          text: `Hello ${req.user.name},\n\nYour report ${filename} was uploaded and analyzed. View it in your dashboard.\n\n- HealthMate`
        });
      } catch (ee) {
        logger.error('Email send error', ee);
      }
    }

    res.json({ file, insight });
  } catch (err) {
    next(err);
  }
};

exports.getFiles = async (req, res, next) => {
  try {
    const files = await File.find({ owner: req.user._id }).sort({ uploadedAt: -1 });
    res.json(files);
  } catch (err) { next(err); }
};

exports.getFile = async (req, res, next) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: 'Not found' });
    if (file.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    const insight = await AiInsight.findOne({ file: file._id });
    res.json({ file, insight });
  } catch (err) { next(err); }
};
