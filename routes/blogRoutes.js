const express = require('express');
const router = express.Router();
const { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog, createComment, getComments } = require('../controllers/blogController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getBlogs).post(protect, createBlog);
router.route('/:id').get(getBlogById).put(protect, updateBlog).delete(protect, deleteBlog);

// Nested Comment Routes
router.route('/:postId/comments').get(getComments).post(protect, createComment);

module.exports = router;