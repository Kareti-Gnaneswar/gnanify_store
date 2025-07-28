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


  const searchjob = async (req, res) => {
  try {
    let { role } = req.query;

    if (!role) {
      return res.status(400).json({
        status: false,
        message: 'role does not exists',
      });
    }
  role = role.trim().replace(/\s+/g, ' ');
    const regex = new RegExp(role.split(' ').join('.*'), 'i');
    const roles = await Job.find({
     role: { $regex: regex }
    })

    res.status(200).json({
      status: true,
      message: 'Search successful',
       roles,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: 'Internal server error',
      error: error.message,
    });
  }
  };


const searchjobs = async (req, res) => {
  try {
    let { role, location, experience } = req.query;

    if (!role && !location && !experience) {
      return res.status(400).json({
        status: false,
        message: 'At least one of role, location or experience must be provided',
      });
    }

    const query = {};

    if (role) {
      role = role.trim().replace(/\s+/g, ' ');
      const roleRegex = new RegExp(role.split(' ').join('.*'), 'i');
      query.role = { $regex: roleRegex };
    }

    if (location) {
      location = location.trim().replace(/\s+/g, ' ');
      const locationRegex = new RegExp(location.split(' ').join('.*'), 'i');
      query.location = { $regex: locationRegex };
    }

    if (experience) {
      const expNum = parseInt(experience, 10);
      if (!isNaN(expNum)) {
        query.experience = { $gte: expNum };
      }
    }

    const roles = await Job.find(query);
    res.status(200).json({
      status: true,
      message: 'Search successful',
      roles,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: 'Internal server error',
      error: error.message,
    });
  }
};

module.exports = {
    createJob,
    getAllJobs,
    deleteJob,
    searchjob,
    searchjobs,
}