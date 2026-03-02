const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const {
    getAllCourses,
    createCourse,
    updateCourse,
    deleteCourse,
    getAllUsers,
    getDashboardStats,
} = require('../controllers/adminController');

// All admin routes are protected
router.use(verifyToken, isAdmin);

// GET /api/admin/stats
router.get('/stats', getDashboardStats);

// GET /api/admin/courses
router.get('/courses', getAllCourses);

// POST /api/admin/courses
router.post('/courses', createCourse);

// PUT /api/admin/courses/:id
router.put('/courses/:id', updateCourse);

// DELETE /api/admin/courses/:id
router.delete('/courses/:id', deleteCourse);

// GET /api/admin/users
router.get('/users', getAllUsers);

module.exports = router;
