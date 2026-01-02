const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// ===========================
// Neon Database Connection
// ===========================
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://neondb_owner:npg_5teFPkXso0HU@ep-withered-night-adqqtzbc-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  ssl: { rejectUnauthorized: false }
});

// ===========================
// EMPLOYEES API
// ===========================

// ➕ Add Employee
app.post('/api/employees', async (req, res) => {
  const { name, job_title, salary } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO employees (name, job_title, salary)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, job_title, salary]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error adding employee:", error.message);
    res.status(500).json({ message: "Failed to add employee" });
  }
});

// 📥 Get All Employees
app.get('/api/employees', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, job_title, salary FROM employees ORDER BY id ASC`
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching employees:", error.message);
    res.status(500).json({ message: "Failed to fetch employees" });
  }
});

// ===========================
// Test API
// ===========================
app.get('/', (req, res) => {
  res.send("Amanullah API is Running Live!");
});

// ===========================
// Start Server
// ===========================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
