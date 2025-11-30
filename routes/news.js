const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getNews,
  getSingleNews,
  createNews,
  updateNews,
  deleteNews,
  getAllNewsAdmin,
} = require('../controllers/newsController');
const { protect, authorize } = require('../middleware/auth');

// Validation rules
const newsValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('summary')
    .trim()
    .notEmpty()
    .withMessage('Summary is required')
    .isLength({ max: 300 })
    .withMessage('Summary cannot exceed 300 characters'),
  body('category')
    .optional()
    .isIn([
      'Technology',
      'Sports',
      'Politics',
      'Business',
      'Entertainment',
      'Health',
      'Science',
      'Other',
    ])
    .withMessage('Invalid category'),
];

// Public routes
router.get('/', getNews);
router.get('/:id', getSingleNews);

// Admin routes
router.post(
  '/',
  protect,
  authorize('admin'),
  newsValidation,
  createNews
);
router.put(
  '/:id',
  protect,
  authorize('admin'),
  newsValidation,
  updateNews
);
router.delete('/:id', protect, authorize('admin'), deleteNews);
router.get('/admin/all', protect, authorize('admin'), getAllNewsAdmin);

module.exports = router;
