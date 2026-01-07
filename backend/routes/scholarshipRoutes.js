const express = require('express');
const router = express.Router();
const {
  getAllScholarships,
  getFeaturedScholarships,
  getScholarshipById,
  applyForScholarship,
  getUserAppliedScholarships,
  createScholarship,
  updateScholarship,
  deleteScholarship,
} = require('../controllers/scholarshipController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getAllScholarships);
router.get('/featured', getFeaturedScholarships);
router.get('/applied', protect, getUserAppliedScholarships);
router.get('/:id', getScholarshipById);
router.post('/:id/apply', protect, applyForScholarship);

// Admin routes (protected and authorized)
router.post('/', protect, authorize('admin'), createScholarship);
router.put('/:id', protect, authorize('admin'), updateScholarship);
router.delete('/:id', protect, authorize('admin'), deleteScholarship);

module.exports = router;
