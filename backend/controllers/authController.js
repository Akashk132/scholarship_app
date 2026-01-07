const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// Register user
exports.register = async (req, res) => {
  try {
    const { fullName, email, password, phone, dateOfBirth, gender, address, city, state, zipCode, educationLevel, gpa, fieldOfStudy } = req.body;

    // Validation
    if (!fullName || !email || !password || !phone || !dateOfBirth || !gender || !address || !city || !state || !zipCode || !educationLevel || !fieldOfStudy) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    // Check if user exists
    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Create user
    user = await User.create({
      fullName,
      email,
      password,
      phone,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      zipCode,
      educationLevel,
      gpa: gpa || 3.5,
      fieldOfStudy,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('appliedScholarships.scholarshipId');

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.user.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Register admin
exports.registerAdmin = async (req, res) => {
  try {
    const { fullName, email, password, phone, adminSecretCode } = req.body;

    // Validation
    if (!fullName || !email || !password || !phone || !adminSecretCode) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    // Verify admin secret code
    const validAdminCode = process.env.ADMIN_SECRET_CODE || 'ADMIN_SECRET_2024';
    if (adminSecretCode !== validAdminCode) {
      return res.status(403).json({ success: false, message: 'Invalid admin registration code' });
    }

    // Check if user exists
    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Create admin user
    user = await User.create({
      fullName,
      email,
      password,
      phone,
      role: 'admin',
      // Admin users don't need student fields
      dateOfBirth: new Date('2000-01-01'),
      gender: 'Other',
      address: 'Admin',
      city: 'Admin',
      state: 'Admin',
      zipCode: '00000',
      educationLevel: 'Master',
      gpa: 4.0,
      fieldOfStudy: 'Administration',
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
