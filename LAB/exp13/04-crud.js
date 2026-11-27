// Section 9: Basic CRUD Operations
// Run: node 04-crud.js
const mongoose = require('mongoose');
const Student = require('./studentModel');

const main = async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/schoolDB');
  console.log('MongoDB Connected');

  // Re-runnable: start with an empty students collection
  await Student.deleteMany({});

  // (1) Create – Insert a Document
  console.log('\n--- (1) Create ---');
  const newStudent = new Student({
    name: "Alice",
    age: 22,
    course: "B.Tech",
    marks: 88
  });

  await newStudent.save();
  console.log('Student added!');

  // (2) Read – Find Documents
  console.log('\n--- (2) Read ---');
  // Find all
  const students = await Student.find();
  console.log(students);

  // Find with condition
  const result = await Student.findOne({ name: "Alice" });
  console.log(result);

  // (3) Update – Modify Existing Document
  console.log('\n--- (3) Update ---');
  const updateResult = await Student.updateOne({ name: "Alice" }, { $set: { marks: 92 } });
  console.log('Record updated');
  console.log(updateResult);
  console.log('Alice after update:', await Student.findOne({ name: "Alice" }));

  // (4) Delete – Remove Document
  console.log('\n--- (4) Delete ---');
  const deleteResult = await Student.deleteOne({ name: "Alice" });
  console.log('Record deleted');
  console.log(deleteResult);
  console.log('Students left:', await Student.countDocuments());

  await mongoose.disconnect();
  console.log('\nMongoDB Disconnected');
};

main().catch(err => {
  console.error('Error:', err);
  return mongoose.disconnect();
});
