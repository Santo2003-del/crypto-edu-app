const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// GET /api/courses - Get all published courses (Public)
router.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find({ isPublished: true }).select('-content');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// GET /api/courses/:id - Get single course (Public)
router.get('/courses/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course || !course.isPublished) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
