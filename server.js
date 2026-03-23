require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const redis = require('redis');

const app = express();

// PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Redis
const redisClient = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
});

redisClient.connect();

app.get('/', async (req, res) => {
  const cacheKey = "homepage";

  // Check Redis
  const cachedData = await redisClient.get(cacheKey);

  if (cachedData) {
    console.log("Serving from Redis");
    return res.json(JSON.parse(cachedData));
  }

  // Fetch from DB
  const result = await pool.query('SELECT NOW()');

  // Save in Redis (expire in 60 seconds)
  await redisClient.set(cacheKey, JSON.stringify(result.rows[0]), {
    EX: 60,
  });

  console.log("Serving from DB");
  res.json(result.rows[0]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});