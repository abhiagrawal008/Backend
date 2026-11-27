// Section 6: Authentication and Security — Creating Users and Roles (Mongo Shell Example)
// Run: mongosh --quiet create-user.mongosh.js
//
// The sheet runs this in the admin database:
//   use admin;
//   db.createUser({ user: "adminUser", pwd: "securePassword123",
//                   roles: [ { role: "userAdminAnyDatabase", db: "admin" } ] });
// Here the same user is created in the lab database schoolDB instead of admin, so schoolDB
// is its authentication database. userAdminAnyDatabase exists only in admin, so the role is
// userAdmin on schoolDB, which gives the same user-management rights for this one database.
// Authentication is NOT switched on for the server (security.authorization stays off).

// Same as `use schoolDB;` in the interactive shell (`use` does not work inside a script file)
db = db.getSiblingDB('schoolDB');
print(`Current database: ${db.getName()}`);

// Re-runnable: remove the user from a previous run first
if (db.getUser('adminUser')) {
  db.dropUser('adminUser');
  print('Removed adminUser from a previous run');
}

print('\n> db.createUser(...)');
printjson(db.createUser({
  user: "adminUser",
  pwd: "securePassword123",
  roles: [ { role: "userAdmin", db: "schoolDB" } ]
}));

print('\n> db.getUsers()');
printjson(db.getUsers());
