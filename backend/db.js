import pkg from 'pg';
const { Pool } = pkg;
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  host: "db", 
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'yourpassword',
  database: process.env.DB_NAME || 'fullstack_db',
  port: 5432,
});

// This helps prevent the "Code 1" crash by testing the connection
const connectWithRetry = () => {
  pool.query('SELECT NOW()', (err, res) => {
    if (err) {
      console.error('❌ Database not ready yet, retrying in 2 seconds...');
      setTimeout(connectWithRetry, 2000);
    } else {
      console.log('✅ Database Connected Successfully!');
    }
  });
};

connectWithRetry();

export default pool;