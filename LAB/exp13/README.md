# exp13
Experiment 13: Installation of MongoDB

- [Open experiment report](REPORT.md)
- Installation check: [output/installation.txt](output/installation.txt)
- Shared model: [studentModel.js](studentModel.js), sample data: [sampleStudents.js](sampleStudents.js)

| File | Sheet section | What it shows | Output |
|------|---------------|---------------|--------|
| [01-connect.js](01-connect.js) | 5. Connecting MongoDB to Node.js | `mongoose.connect()` to `schoolDB` | [output/01-connect.txt](output/01-connect.txt) |
| [create-user.mongosh.js](create-user.mongosh.js) | 6. Authentication and Security | `db.createUser()` in `schoolDB`, `db.getUsers()`, login with the user | [output/create-user.txt](output/create-user.txt) |
| [studentModel.js](studentModel.js) | 7. Model Creation | `studentSchema` and the `Student` model | used by the scripts below |
| [02-model.js](02-model.js) | 7. Model Creation (and "Do I need to create collections manually?") | the `students` collection is created by Mongoose; schema paths, casting and validation | [output/02-model.txt](output/02-model.txt) |
| [03-connection-handling.js](03-connection-handling.js) | 8. Managing Database Connections | `connectDB()` / `disconnectDB()` on Ctrl+C, connection pool reuse | [output/03-connection-handling.txt](output/03-connection-handling.txt) |
| [04-crud.js](04-crud.js) | 9. Basic CRUD Operations | `save()`, `find()`, `findOne()`, `updateOne()`, `deleteOne()` | [output/04-crud.txt](output/04-crud.txt) |
| [05-query-operators.js](05-query-operators.js) | 10. Query Operators and Filters | `$gt`, AND with `$gte`, `$or` with `$lt` | [output/05-query-operators.txt](output/05-query-operators.txt) |
| [06-sort-limit-project.js](06-sort-limit-project.js) | 11. Sorting, Limiting, and Projecting Results | `sort({ marks: -1 })`, `limit(5)`, projection `{ name: 1, course: 1, _id: 0 }` | [output/06-sort-limit-project.txt](output/06-sort-limit-project.txt) |

All scripts use the local server and the database `schoolDB` (collection `students`).

## Setup (macOS, already done on this machine)

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
mongosh                                   # verify: opens the shell on 127.0.0.1:27017
```

Node.js project:

```bash
cd exp13
npm init -y
npm install mongoose                      # or just `npm install` after cloning
```

## How to run

```bash
node 01-connect.js
mongosh --quiet create-user.mongosh.js    # creates adminUser in schoolDB (re-runnable)
node 02-model.js
node 03-connection-handling.js            # press Ctrl+C to disconnect
node 04-crud.js                           # empties students first, then create/read/update/delete
node 05-query-operators.js                # reloads the 7 sample students
node 06-sort-limit-project.js             # reloads the 7 sample students
```

The same scripts are in `package.json`: `npm run connect`, `npm run create-user`, `npm run model`, `npm run connection`, `npm run crud`, `npm run query`, `npm run sort`.

Log in as the lab user (authorization is not switched on for the server, so this only checks the credentials):

```bash
mongosh schoolDB -u adminUser -p securePassword123 --authenticationDatabase schoolDB
```

Explore the data:

```bash
mongosh schoolDB    # then: db.students.find(), db.getUsers()
```

Remove the lab user and database when no longer needed:

```bash
mongosh schoolDB --eval 'db.dropUser("adminUser"); db.dropDatabase()'
```
