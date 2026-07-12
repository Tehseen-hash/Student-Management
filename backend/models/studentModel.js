const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'students.json');

const getStudentsData = () => {
  const jsonData = fs.readFileSync(dataFilePath);
  return JSON.parse(jsonData);
};

const saveStudentsData = (data) => {
  const stringifyData = JSON.stringify(data, null, 2);
  fs.writeFileSync(dataFilePath, stringifyData);
};

// Get all students
exports.getAllStudents = () => {
  return getStudentsData();
};

// Get student by ID
exports.getStudentById = (id) => {
  const students = getStudentsData();
  return students.find(student => student.id === parseInt(id));
};

// Add a new student
exports.addStudent = (studentData) => {
  const students = getStudentsData();
  const maxId = students.reduce((max, student) => Math.max(max, student.id), 0);
  const newStudent = { id: maxId + 1, ...studentData };
  students.push(newStudent);
  saveStudentsData(students);
  return newStudent;
};

// Update a student
exports.updateStudent = (id, studentData) => {
  const students = getStudentsData();
  const index = students.findIndex(student => student.id === parseInt(id));
  
  if (index !== -1) {
    students[index] = { ...students[index], ...studentData };
    saveStudentsData(students);
    return students[index];
  }
  return null;
};

// Delete a student
exports.deleteStudent = (id) => {
  const students = getStudentsData();
  const index = students.findIndex(student => student.id === parseInt(id));
  
  if (index !== -1) {
    const deletedStudent = students.splice(index, 1);
    saveStudentsData(students);
    return deletedStudent[0];
  }
  return null;
};
