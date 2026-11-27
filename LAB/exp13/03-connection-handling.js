// Section 8: Managing Database Connections (Safe Connection Handling + Connection Pooling)
// Run: node 03-connection-handling.js   then press Ctrl+C to disconnect
// The sheet's snippet connects to testDB. This lab keeps all of its data in schoolDB.
const mongoose = require('mongoose');
const Student = require('./studentModel');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/schoolDB');
    console.log('Database connected');
  } catch (error) {
    console.error('Connection error:', error);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  console.log('Database disconnected');
};

// Connection pooling: Mongoose keeps one pool of connections that every query shares
const showConnectionPool = async () => {
  await Student.init(); // let Mongoose finish its own setup queries first

  const client = mongoose.connection.getClient();
  console.log(`Pool settings: maxPoolSize = ${client.options.maxPoolSize}, minPoolSize = ${client.options.minPoolSize}`);

  // Count what the pool does while the queries run
  let created = 0;
  let checkedOut = 0;
  const used = new Set();
  client.on('connectionCreated', () => created++);
  client.on('connectionCheckedOut', event => {
    checkedOut++;
    used.add(event.connectionId);
  });
  const report = label => {
    console.log(`${label} -> ${checkedOut} check-outs from the pool, served by ${used.size} connection(s), ${created} newly opened`);
    created = 0;
    checkedOut = 0;
    used.clear();
  };

  // 10 requests at the same time: the pool opens a few connections and shares them
  await Promise.all(Array.from({ length: 10 }, () => Student.countDocuments()));
  report('10 queries in parallel');

  // 10 requests one after another: the open connections are reused, none are opened
  for (let i = 0; i < 10; i++) await Student.countDocuments();
  report('10 queries in a row   ');
};

connectDB().then(async () => {
  if (mongoose.connection.readyState !== 1) return;
  await showConnectionPool();
  console.log('Press Ctrl+C to disconnect');
});

// On exit
process.on('SIGINT', async () => {
  await disconnectDB();
  process.exit(0);
});
