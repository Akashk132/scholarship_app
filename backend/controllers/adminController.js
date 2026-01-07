const Scholarship = require('../models/Scholarship');
const User = require('../models/User');

// Create scholarship
exports.createScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: scholarship,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update scholarship
exports.updateScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!scholarship) {
      return res.status(404).json({ success: false, message: 'Scholarship not found' });
    }

    res.status(200).json({
      success: true,
      data: scholarship,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete scholarship
exports.deleteScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndDelete(req.params.id);

    if (!scholarship) {
      return res.status(404).json({ success: false, message: 'Scholarship not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Scholarship deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all applications for a scholarship
exports.getScholarshipApplications = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id).populate('appliers.userId');

    if (!scholarship) {
      return res.status(404).json({ success: false, message: 'Scholarship not found' });
    }

    res.status(200).json({
      success: true,
      data: scholarship.appliers,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Review application (accept or reject)
exports.reviewApplication = async (req, res) => {
  try {
    const { scholarshipId, userId, status } = req.body;

    if (!scholarshipId || !userId || !status) {
      return res.status(400).json({
        success: false,
        message: 'Please provide scholarshipId, userId, and status',
      });
    }

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either Approved or Rejected',
      });
    }

    // Update scholarship appliers
    const scholarship = await Scholarship.findById(scholarshipId);

    if (!scholarship) {
      return res.status(404).json({ success: false, message: 'Scholarship not found' });
    }

    const applier = scholarship.appliers.find((app) => app.userId.toString() === userId);

    if (!applier) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    applier.status = status;
    await scholarship.save();

    // Update user's applied scholarships
    const user = await User.findById(userId);
    const userApp = user.appliedScholarships.find((app) => app.scholarshipId.toString() === scholarshipId);

    if (userApp) {
      userApp.status = status;
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: `Application ${status.toLowerCase()} successfully`,
      data: {
        scholarshipId,
        userId,
        status,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all applications (pending, approved, rejected)
exports.getAllApplications = async (req, res) => {
  try {
    const { status } = req.query;

    let filter = {};
    if (status && ['Pending', 'Approved', 'Rejected'].includes(status)) {
      filter = { 'appliers.status': status };
    }

    const scholarships = await Scholarship.find(filter).populate('appliers.userId', 'fullName email');

    const allApplications = [];
    scholarships.forEach((scholarship) => {
      scholarship.appliers.forEach((applier) => {
        allApplications.push({
          _id: applier._id,
          scholarshipId: scholarship._id,
          scholarshipTitle: scholarship.title,
          userId: applier.userId._id,
          userName: applier.userId.fullName,
          userEmail: applier.userId.email,
          appliedAt: applier.appliedAt,
          status: applier.status,
        });
      });
    });

    res.status(200).json({
      success: true,
      count: allApplications.length,
      data: allApplications,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalScholarships = await Scholarship.countDocuments();
    const totalApplications = await Scholarship.aggregate([
      {
        $project: {
          count: { $size: '$appliers' },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$count' },
        },
      },
    ]);

    const pendingApplications = await Scholarship.aggregate([
      {
        $project: {
          appliers: {
            $filter: {
              input: '$appliers',
              as: 'app',
              cond: { $eq: ['$$app.status', 'Pending'] },
            },
          },
        },
      },
      {
        $project: {
          count: { $size: '$appliers' },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$count' },
        },
      },
    ]);

    const approvedApplications = await Scholarship.aggregate([
      {
        $project: {
          appliers: {
            $filter: {
              input: '$appliers',
              as: 'app',
              cond: { $eq: ['$$app.status', 'Approved'] },
            },
          },
        },
      },
      {
        $project: {
          count: { $size: '$appliers' },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$count' },
        },
      },
    ]);

    const totalUsers = await User.countDocuments({ role: 'student' });

    res.status(200).json({
      success: true,
      data: {
        totalScholarships,
        totalApplications: totalApplications[0]?.total || 0,
        pendingApplications: pendingApplications[0]?.total || 0,
        approvedApplications: approvedApplications[0]?.total || 0,
        totalStudents: totalUsers,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
