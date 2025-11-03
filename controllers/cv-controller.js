const CV = require("../models/cv-model");

exports.createCV = async (req, res) => {
  try {
    const {
      user,
      basicDetails,
      education,
      experience,
      projects,
      skills,
      socials,
      layout,
    } = req.body;

    const cv = new CV({
      user,
      basicDetails,
      education,
      experience,
      projects,
      skills,
      socials,
      layout,
    });
    await cv.save();
    res
      .status(201)
      .json({ success: true, message: "CV created successfully", cv });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getUserCVs = async (req, res) => {
  try {
    const { userId } = req.params;
    const cvs = await CV.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, cvs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCVById = async (req, res) => {
  try {
    const cv = await CV.findById(req.params.id);
    if (!cv)
      return res.status(404).json({ success: false, message: "CV not found" });
    res.status(200).json({ success: true, cv });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateCV = async (req, res) => {
  try {
    const cv = await CV.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!cv)
      return res.status(404).json({ success: false, message: "CV not found" });
    res
      .status(200)
      .json({ success: true, message: "CV updated successfully", cv });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteCV = async (req, res) => {
  try {
    const cv = await CV.findByIdAndDelete(req.params.id);
    if (!cv)
      return res.status(404).json({ success: false, message: "CV not found" });
    res.status(200).json({ success: true, message: "CV deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
