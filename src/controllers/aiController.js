const { geminiAnalyze } = require('../utils/geminiClient');

exports.analyze = async (req, res, next) => {
  try {
    const { fileUrl } = req.body;
    if (!fileUrl) return res.status(400).json({ message: 'fileUrl required' });
    const aiRes = await geminiAnalyze(fileUrl);
    res.json(aiRes);
  } catch (err) { next(err); }
};
