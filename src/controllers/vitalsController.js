const Vitals = require('../models/Vitals');

exports.createVital = async (req, res, next) => {
  try {
    const { type, value, note, recordedAt } = req.body;
    const v = await Vitals.create({
      owner: req.user._id,
      type,
      value,
      note,
      recordedAt: recordedAt || Date.now()
    });
    res.json(v);
  } catch (err) { next(err); }
};

exports.getVitals = async (req, res, next) => {
  try {
    const vitals = await Vitals.find({ owner: req.user._id }).sort({ recordedAt: -1 });
    res.json(vitals);
  } catch (err) { next(err); }
};
