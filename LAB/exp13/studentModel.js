// Section 7: Model Creation (Schema and Model Example)
// Used by the CRUD, query, sorting and connection scripts: require('./studentModel')
const mongoose = require('mongoose');

// Define schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
  marks: Number
});

// Create model
const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
