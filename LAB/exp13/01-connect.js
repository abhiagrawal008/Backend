// Section 5: Connecting MongoDB to Node.js (Connection Example)
// Run: node 01-connect.js
const mongoose = require('mongoose');

// The sheet also passes { useNewUrlParser: true, useUnifiedTopology: true }.
// Those options have done nothing since Mongoose 6, and the MongoDB driver used by
// Mongoose 9 rejects them:
//   MongoParseError: options usenewurlparser, useunifiedtopology are not supported
// so they are left out here.
mongoose.connect('mongodb://127.0.0.1:27017/schoolDB')
.then(() => {
  console.log('MongoDB Connected');

  const conn = mongoose.connection;
  console.log('Host:', `${conn.host}:${conn.port}`);
  console.log('Database:', conn.name);
  console.log('readyState:', conn.readyState, '(1 = connected)');

  // Close the connection so the script ends
  return mongoose.disconnect();
})
.then(() => console.log('MongoDB Disconnected'))
.catch(err => console.log('Connection error:', err));
