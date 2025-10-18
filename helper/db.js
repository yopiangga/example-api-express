import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "yopiangga",
  database: process.env.DB_NAME || "testdb",
});

export default db;

// docker run --name mysql-container-2 -e MYSQL_ROOT_PASSWORD=yopiangga -p 3306:3306 -d mysql:8.0
