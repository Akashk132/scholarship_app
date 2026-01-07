const Scholarship = require('../models/Scholarship');
const User = require('../models/User');

// Get all scholarships
exports.getAllScholarships = async (req, res) => {
  try {
    const { category, minAmount, maxAmount, search } = req.query;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (minAmount || maxAmount) {
      filter.amount = {};
      if (minAmount) filter.amount.$gte = minAmount;
      if (maxAmount) filter.amount.$lte = maxAmount;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'provider.name': { $regex: search, $options: 'i' } },
      ];
    }

    const scholarships = await Scholarship.find(filter);

    res.status(200).json({
      success: true,
      count: scholarships.length,
      data: scholarships,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get featured scholarships
exports.getFeaturedScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.find({ featured: true }).limit(6);

    res.status(200).json({
      success: true,
      count: scholarships.length,
      data: scholarships,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get scholarship by ID
exports.getScholarshipById = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);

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

// Apply for scholarship
exports.applyForScholarship = async (req, res) => {
  try {
    const scholarshipId = req.params.id;
    const userId = req.user.id;

    const scholarship = await Scholarship.findById(scholarshipId);

    if (!scholarship) {
      return res.status(404).json({ success: false, message: 'Scholarship not found' });
    }

    const user = await User.findById(userId);

    // Check if already applied
    const alreadyApplied = user.appliedScholarships.some(
      (app) => app.scholarshipId.toString() === scholarshipId
    );

    if (alreadyApplied) {
      return res.status(400).json({ success: false, message: 'You have already applied for this scholarship' });
    }

    // Add to user's applied scholarships
    user.appliedScholarships.push({
      scholarshipId,
      status: 'Pending',
    });

    // Add user to scholarship's appliers
    scholarship.appliers.push({
      userId,
    });

    await user.save();
    await scholarship.save();

    res.status(200).json({
      success: true,
      message: 'Successfully applied for scholarship',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user applied scholarships
exports.getUserAppliedScholarships = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('appliedScholarships.scholarshipId');

    res.status(200).json({
      success: true,
      count: user.appliedScholarships.length,
      data: user.appliedScholarships,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create scholarship (Admin)
exports.createScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.create(req.body);

    res.status(201).json({
      success: true,
      data: scholarship,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update scholarship (Admin)
exports.updateScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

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

// Delete scholarship (Admin)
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
