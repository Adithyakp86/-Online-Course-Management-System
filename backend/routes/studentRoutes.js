const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET all students (with populated course data)
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().populate('enrolledCourse');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single student
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('enrolledCourse');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE student
router.post('/', async (req, res) => {
  const student = new Student({
    name: req.body.name,
    email: req.body.email,
    enrolledCourse: req.body.enrolledCourse || null
  });

  try {
    const newStudent = await student.save();
    const populatedStudent = await Student.findById(newStudent._id).populate('enrolledCourse');
    res.status(201).json(populatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE student
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (req.body.name) student.name = req.body.name;
    if (req.body.email) student.email = req.body.email;
    if (req.body.enrolledCourse !== undefined) student.enrolledCourse = req.body.enrolledCourse;

    const updatedStudent = await student.save();
    const populatedStudent = await Student.findById(updatedStudent._id).populate('enrolledCourse');
    res.json(populatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE student
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    await student.deleteOne();
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
