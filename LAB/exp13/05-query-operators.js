// Section 10: Query Operators and Filters
// Run: node 05-query-operators.js
const mongoose = require('mongoose');
const Student = require('./studentModel');
const sampleStudents = require('./sampleStudents');

const show = (title, docs) => {
  console.log(`\n${title} -> ${docs.length} student(s)`);
  console.table(docs.map(d => d.toObject()), ['name', 'age', 'course', 'marks']);
};

const main = async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/schoolDB');
  console.log('MongoDB Connected');

  // Re-runnable: replace the collection with the sample students
  await Student.deleteMany({});
  await Student.insertMany(sampleStudents);
  show('All students', await Student.find());

  // Greater than operator
  const topStudents = await Student.find({ marks: { $gt: 80 } });
  show('{ marks: { $gt: 80 } }', topStudents);

  // AND condition
  const csStudents = await Student.find({ course: "CS", marks: { $gte: 75 } });
  show('{ course: "CS", marks: { $gte: 75 } }', csStudents);

  // OR condition
  const special = await Student.find({ $or: [{ course: "IT" }, { marks: { $lt: 50 } }] });
  show('{ $or: [{ course: "IT" }, { marks: { $lt: 50 } }] }', special);

  await mongoose.disconnect();
  console.log('\nMongoDB Disconnected');
};

main().catch(err => {
  console.error('Error:', err);
  return mongoose.disconnect();
});
