import mysql from "mysql";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "nehachinnam@2302",
  database: "blog",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.stack);
  } else {
    console.log("Database connected successfully");
  }
});

export default db;  // Default export





  