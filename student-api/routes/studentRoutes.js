const express = require("express");
const router = express.Router();

const {
    createStudent,
    getAllStudents,
    updateStudent
} = require("../controllers/studentController");

// POST - Create student
router.post("/", createStudent);

// GET - All students
router.get("/", getAllStudents);

// PUT - Update student
router.put("/:id", updateStudent);

module.exports = router;
