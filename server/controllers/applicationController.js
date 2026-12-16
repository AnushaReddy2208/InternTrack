
const Application = require("../models/Application");

// CREATE application
const createApplication = async (req, res) => {
  try {
    const {
      companyName,
      role,
      location,
      applicationLink,
      status,
      appliedDate,
      notes,
    } = req.body;

    if (!companyName || !role) {
      return res.status(400).json({
        message: "Company name and role are required",
      });
    }

    const application = await Application.create({
      user: req.user.id,
      companyName,
      role,
      location,
      applicationLink,
      status,
      appliedDate,
      notes,
    });

    res.status(201).json({
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    console.error("Create application error:", error.message);
    res.status(500).json({
      message: "Unable to create application",
    });
  }
};

// READ all applications of logged-in user
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get applications error:", error.message);
    res.status(500).json({
      message: "Unable to fetch applications",
    });
  }
};

// UPDATE application
const updateApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    const allowedFields = [
      "companyName",
      "role",
      "location",
      "applicationLink",
      "status",
      "appliedDate",
      "notes",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        application[field] = req.body[field];
      }
    });

    await application.save();

    res.status(200).json({
      message: "Application updated successfully",
      application,
    });
  } catch (error) {
    console.error("Update application error:", error.message);
    res.status(500).json({
      message: "Unable to update application",
    });
  }
};

// DELETE application
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete application error:", error.message);
    res.status(500).json({
      message: "Unable to delete application",
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
};
