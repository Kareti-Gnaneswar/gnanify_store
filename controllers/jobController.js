const Job = require("../models/JobUpload");

const createJob = async (req, res) => {
  try {
    const upload = new Job(req.body);
    await upload.save();
    res.status(201).json({ message: 'uploaded job', upload });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getAllJobs = async (req, res) => {
  try {
    const alljobs = await Job.find();
    res.status(200).json(alljobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteJob = async (req, res) => {
    try {
      const deleted = await Job.findByIdAndDelete(req.params.id);
  
      if (!deleted) {
        return res.status(404).json({ success: false, message: "job not found" });
      }
  
      res.status(200).json({ success: true, message: "job deleted" });
    } catch (error) {
      console.error("Delete Job Error:", error);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  };

module.exports = {
    createJob,
    getAllJobs,
    deleteJob
}