import pkg from 'pg';
import dotenv from 'dotenv';
dotenv.config();
const { Pool } = pkg;

// Use CONNECT_STRING if available, otherwise fall back to individual vars
const connectionString = process.env.CONNECT_STRING ||
    (process.env.DB_USER && process.env.DB_PASSWORD && process.env.DB_HOST
        ? `postgresql://${process.env.DB_USER}:${encodeURIComponent(process.env.DB_PASSWORD)}@${process.env.DB_HOST}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`
        : null);

if (!connectionString) {
    throw new Error('Database connection string not provided. Set CONNECT_STRING or DB_* env vars.');
}

const pool = new Pool({
    connectionString,
    ssl: process.env.CONNECT_STRING ? { rejectUnauthorized: false } : false // SSL for Supabase
});

pool.on('connect', () => {
    console.log('Connected to the database');
});

export default pool;