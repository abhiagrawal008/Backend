# Experiment 13 Report

## Objective

Set up MongoDB, connect it to Node.js with Mongoose, create a database user with a role, define a schema and model, handle connections safely, and run CRUD operations, query operators, sorting, limiting and projection on a `students` collection.

## Work Completed

1. **Installation and setup (Section 4).** This machine runs macOS, so the sheet's Homebrew steps apply (`brew tap mongodb/brew`, `brew install mongodb-community`, `brew services start mongodb-community`). MongoDB Community was already installed this way and running as a service, so nothing was reinstalled and no Windows or Ubuntu (`apt`, `systemctl`) commands were used. Checked with `mongod --version`, `mongosh --version`, `brew services list | grep mongo` and `mongosh --eval "db.runCommand({ ping: 1 })"`. The local server `mongodb://127.0.0.1:27017` was used for the whole experiment.
   Output: [output/installation.txt](output/installation.txt)

2. **Connecting MongoDB to Node.js (Section 5).** Created the project with `npm init -y` and ran `npm install mongoose` (Mongoose 9.13.1 with MongoDB driver 7.9.1). `01-connect.js` connects with `mongoose.connect('mongodb://127.0.0.1:27017/schoolDB')`. The sheet's `useNewUrlParser` and `useUnifiedTopology` options were removed. They have done nothing since Mongoose 6, and with this driver the sheet's snippet as written fails with `MongoParseError: options usenewurlparser, useunifiedtopology are not supported`.
   Output: [output/01-connect.txt](output/01-connect.txt)

3. **Authentication and security: creating users and roles (Section 6).** The sheet's example creates `adminUser` in the `admin` database with the role `userAdminAnyDatabase`. To leave the `admin` database alone, `create-user.mongosh.js` runs it against the lab database `schoolDB` instead, with the sheet's username and password. `userAdminAnyDatabase` exists only in `admin`, so the role used is `userAdmin` on `schoolDB`, which gives the same user-management rights for this one database. The user was checked with `db.getUsers()`. Logging in with the sheet's connect command (with `--authenticationDatabase admin` changed to `schoolDB`) worked, and a wrong password was rejected. Authorization was **not** switched on for the server, because other projects on this machine use it without credentials. The role is therefore stored but not enforced.
   Output: [output/create-user.txt](output/create-user.txt)

4. **Model creation (Section 7).** `studentModel.js` is the sheet's `studentSchema` (`name`, `age`, `course`, `marks`) and `Student` model, exported for the other scripts. `02-model.js` drops `students`, loads the model and lists the collections before and after. This answers the sheet's question "Do I need to create collections manually?". It also prints the schema paths and shows casting and validation on two unsaved documents.
   Output: [output/02-model.txt](output/02-model.txt)

5. **Managing database connections (Section 8).** `03-connection-handling.js` is the sheet's `connectDB()` / `disconnectDB()` code with the `SIGINT` handler, so Ctrl+C closes the connection before the process exits. The sheet's snippet uses `testDB`. Here it uses `schoolDB` so all lab data stays in one database. For connection pooling, the script prints the pool settings, then counts pool events while it runs 10 queries in parallel and 10 one after another.
   Output: [output/03-connection-handling.txt](output/03-connection-handling.txt)

6. **Basic CRUD operations (Section 9).** `04-crud.js` empties `students`, then runs the sheet's four steps on Alice (`B.Tech`, marks 88): `new Student(...).save()`, `find()` and `findOne({ name: "Alice" })`, `updateOne(... { $set: { marks: 92 } })` and `deleteOne({ name: "Alice" })`. After the update and delete it reads the data again to confirm them.
   Output: [output/04-crud.txt](output/04-crud.txt)

7. **Query operators and filters (Section 10).** The sheet gives the queries but only one student, so `sampleStudents.js` holds 7 students with the same schema, including Alice and the courses the queries filter on (`CS`, `IT`). `05-query-operators.js` reloads them and runs the sheet's three queries unchanged.
   Output: [output/05-query-operators.txt](output/05-query-operators.txt)

8. **Sorting, limiting and projecting results (Section 11).** `06-sort-limit-project.js` reloads the same 7 students and runs `find().sort({ marks: -1 })`, `find().sort({ marks: -1 }).limit(5)` and `find({}, { name: 1, course: 1, _id: 0 })`.
   Output: [output/06-sort-limit-project.txt](output/06-sort-limit-project.txt)

**Not done:**
- **Cloud Setup (MongoDB Atlas)** and **Using MongoDB Atlas (Cloud)**: these need a cloud account ("Create a free cluster", "Whitelist your IP and create a database user"). The local server was used instead.
- **MongoDB Compass**: the sheet's section is "Using MongoDB Compass on Linux (Optional)". `mongosh` was used to inspect the data instead.
- **Windows** and **Ubuntu Linux** installation steps: not this operating system.
- **"Optional Read"** (installation and troubleshooting on Ubuntu, `mongod.conf` security settings, backup and restore): optional.

### Results observed

| Step | Key output |
|------|------------|
| Installation | `db version v8.3.11`, mongosh `2.11.1`, `mongodb-community started`, ping → `{ ok: 1 }` |
| Connect (`01`) | `MongoDB Connected`, `Host: 127.0.0.1:27017`, `Database: schoolDB`, `readyState: 1` |
| Create user | `createUser` → `{ ok: 1 }`. `getUsers()` → `_id: 'schoolDB.adminUser'`, role `userAdmin` on `schoolDB`, mechanisms `SCRAM-SHA-1`, `SCRAM-SHA-256` |
| Log in as the user | `authenticatedUsers: [ { user: 'adminUser', db: 'schoolDB' } ]`. Wrong password → `MongoServerError: Authentication failed.` |
| Model (`02`) | Collections before the model: `[]`, after: `[ 'students' ]`. `age: "22"` was cast to `22` and the unknown field `city` was dropped. `marks: "eighty"` → `Cast to Number failed ... at path "marks"` |
| Connections (`03`) | `maxPoolSize = 100`, `minPoolSize = 0`. 10 parallel queries were served by 6 connections (5–7 across runs). 10 queries in a row were served by 1 connection with 0 newly opened. Ctrl+C → `Database disconnected` |
| Create (`04`) | `Student added!` |
| Read (`04`) | `find()` and `findOne()` return Alice with `marks: 88` |
| Update (`04`) | `Record updated`, `matchedCount: 1`, `modifiedCount: 1`, Alice now has `marks: 92` |
| Delete (`04`) | `Record deleted`, `deletedCount: 1`, `Students left: 0` |
| `$gt` 80 on marks | Alice 88, Carol 92, Eve 81 (3) |
| course "CS" and `$gte` 75 on marks | Bob 76, Carol 92 (2). David (CS, 68) is left out |
| `$or`: course "IT" or `$lt` 50 on marks | Eve, Frank (IT) and Grace (45) (3) |
| `sort({ marks: -1 })` | Carol 92, Alice 88, Eve 81, Bob 76, David 68, Frank 55, Grace 45 |
| `.limit(5)` | Carol, Alice, Eve, Bob, David |
| Projection | `{ name: 'Alice', course: 'B.Tech' }` ... only `name` and `course`, no `_id` |

Connecting alone did not create the database: `schoolDB` was not in the database list after `01-connect.js`. It appeared once Mongoose created the `students` collection for the model in `02-model.js`.

## Conclusion

MongoDB was running locally on macOS through Homebrew, and Mongoose connected to it with one connection string. The database and collection did not have to be created by hand. Mongoose created `students` from the `Student` model. It also cast values to the schema types and rejected a wrong type. The `connectDB` / `disconnectDB` pattern with a `SIGINT` handler closes the connection cleanly, and the pool reused its open connections instead of opening a new one per query. `save()`, `find()`, `findOne()`, `updateOne()` and `deleteOne()` covered CRUD. `$gt`, `$gte`, `$lt` and `$or` filtered the data, and `sort()`, `limit()` and projection shaped the results. Creating a user with a role is separate from enforcing it: the user and its SCRAM credentials worked, but roles only restrict access once authorization is switched on in the server configuration.
