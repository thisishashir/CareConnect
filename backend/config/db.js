import mysql from "mysql2/promise";

/*
  TEMPORARY HARD-CODED CONFIG
  (to bypass Windows .env issues)
*/
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "hAshir@1234",
  database: "careconnect",
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
