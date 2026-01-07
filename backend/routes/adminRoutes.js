const express = require('express');
const router = express.Router();
const {
  createScholarship,
  updateScholarship,
  deleteScholarship,
  getScholarshipApplications,
  reviewApplication,
  getAllApplications,
  getDashboardStats,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All admin routes are protected and require admin role
router.use(protect, authorize('admin'));

// Scholarship management
router.post('/scholarships', createScholarship);
router.put('/scholarships/:id', updateScholarship);
router.delete('/scholarships/:id', deleteScholarship);

// Application management
router.get('/scholarships/:id/applications', getScholarshipApplications);
router.post('/applications/review', reviewApplication);
router.get('/applications', getAllApplications);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

module.exports = router;
