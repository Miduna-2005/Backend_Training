const Student = require("../models/Student");

// CREATE STUDENT
exports.createStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: "Student added successfully",
            data: student
        });
    } catch (error) {
        if (error.code === 11000) {
            res.status(400).json({
                message: "Duplicate roll number in the same school"
            });
        } else {
            res.status(500).json({ message: error.message });
        }
    }
};

// GET ALL STUDENTS
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE STUDENT
exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Student updated successfully",
            data: updatedStudent
        });
    } catch (error) {
        if (error.code === 11000) {
            res.status(400).json({
                message: "Roll number already exists in this school"
            });
        } else {
            res.status(500).json({ message: error.message });
        }
    }
};
