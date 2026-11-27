// Section 11: Sorting, Limiting, and Projecting Results
// Run: node 06-sort-limit-project.js
const mongoose = require('mongoose');
const Student = require('./studentModel');
const sampleStudents = require('./sampleStudents');

const show = (title, docs) => {
  console.log(`\n${title} -> ${docs.length} student(s)`);
  console.table(docs.map(d => d.toObject()), ['name', 'course', 'marks']);
};

const main = async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/schoolDB');
  console.log('MongoDB Connected');

  // Re-runnable: replace the collection with the sample students
  await Student.deleteMany({});
  await Student.insertMany(sampleStudents);
  show('Unsorted (insertion order)', await Student.find());

  // Sorting
  const sorted = await Student.find().sort({ marks: -1 }); // Descending
  show('Sorting: find().sort({ marks: -1 })', sorted);

  // Limiting
  const top5 = await Student.find().sort({ marks: -1 }).limit(5);
  show('Limiting: find().sort({ marks: -1 }).limit(5)', top5);

  // Projection (select specific fields)
  const namesOnly = await Student.find({}, { name: 1, course: 1, _id: 0 });
  console.log(`\nProjection: find({}, { name: 1, course: 1, _id: 0 }) -> ${namesOnly.length} student(s)`);
  console.log(namesOnly);

  await mongoose.disconnect();
  console.log('\nMongoDB Disconnected');
};

main().catch(err => {
  console.error('Error:', err);
  return mongoose.disconnect();
});
