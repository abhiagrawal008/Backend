// Section 7: Model Creation, plus Section 4 "Do I need to create collections manually?"
// Run: node 02-model.js
const mongoose = require('mongoose');

const listCollections = async () =>
  (await mongoose.connection.db.listCollections().toArray()).map(c => c.name);

const main = async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/schoolDB');
  console.log('MongoDB Connected');

  // Re-runnable: start without the students collection
  await mongoose.connection.db.dropCollection('students').catch(() => {});
  console.log('Collections before the model is created:', await listCollections());

  // Loading the model file compiles the model: mongoose.model('Student', studentSchema)
  const Student = require('./studentModel');
  await Student.init(); // wait for Mongoose to finish creating the collection

  console.log('Collections after the model is created: ', await listCollections());
  console.log();

  // Model: the interface to the collection
  console.log('Model name:', Student.modelName);
  console.log('Collection name:', Student.collection.collectionName, '(model name, lower-cased and pluralised)');

  // Schema: the structure and rules for documents
  console.log('Schema paths:');
  Student.schema.eachPath((path, schemaType) => console.log(`  ${path}: ${schemaType.instance}`));
  console.log();

  // The schema casts values to the declared types and drops fields it does not define
  // (nothing is saved here; validate() only checks the document)
  const ok = new Student({ name: 'Alice', age: '22', course: 'B.Tech', marks: 88, city: 'Dehradun' });
  console.log('Built from { age: "22", city: "Dehradun", ... }:', ok.toObject());
  await ok.validate();
  console.log('Validation: passed');

  const bad = new Student({ name: 'Alice', age: 22, course: 'B.Tech', marks: 'eighty' });
  try {
    await bad.validate();
  } catch (err) {
    console.log('Built with marks: "eighty" ->', err.errors.marks.message);
  }

  await mongoose.disconnect();
  console.log('MongoDB Disconnected');
};

main().catch(err => {
  console.error('Error:', err);
  return mongoose.disconnect();
});
