const Student = require('../models/studentModel');

// Validation Helper
const validateStudent = (data) => {
  const { fullName, email, department, semester } = data;
  if (!fullName || fullName.trim() === '') return 'Full Name cannot be empty.';
  if (!email || email.trim() === '') return 'Email cannot be empty.';
  
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  if (!emailRegex.test(email)) return 'Email format must be valid.';
  
  if (!department || department.trim() === '') return 'Department cannot be empty.';
  if (!semester) return 'Semester cannot be empty.';
  if (isNaN(semester)) return 'Semester must be a number.';
  
  return null;
};

// GET /students
exports.getStudents = (req, res) => {
  try {
    const students = Student.getAllStudents();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// GET /students/:id
exports.getStudent = (req, res) => {
  try {
    const student = Student.getStudentById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student Not Found' });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// POST /students
exports.createStudent = (req, res) => {
  try {
    const validationError = validateStudent(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const { fullName, email, department, semester } = req.body;
    const newStudent = Student.addStudent({
      fullName,
      email,
      department,
      semester: Number(semester)
    });

    res.status(201).json({ message: 'Student added successfully.', data: newStudent });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// PUT /students/:id
exports.updateStudent = (req, res) => {
  try {
    const validationError = validateStudent(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const { fullName, email, department, semester } = req.body;
    const updatedStudent = Student.updateStudent(req.params.id, {
      fullName,
      email,
      department,
      semester: Number(semester)
    });

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student Not Found' });
    }

    res.status(200).json({ message: 'Student updated successfully.', data: updatedStudent });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// DELETE /students/:id
exports.deleteStudent = (req, res) => {
  try {
    const deletedStudent = Student.deleteStudent(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student Not Found' });
    }
    res.status(200).json({ message: 'Student deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
