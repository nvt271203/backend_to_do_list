// Kết nối tới cơ sở dữ liệu Postgres của Supabase
// - OPTION: đặt `SUPABASE_DB_URL` trong .env (format: postgres://user:pass@host:5432/dbname)
// - Hoặc set các biến riêng lẻ: DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME
require('dotenv').config();

const { Pool } = require('pg');

const connectionString = process.env.SUPABASE_DB_URL ||
	(process.env.DB_USER && process.env.DB_PASSWORD && process.env.DB_HOST
		? `postgresql://${process.env.DB_USER}:${encodeURIComponent(process.env.DB_PASSWORD)}@${process.env.DB_HOST}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`
		: null);

if (!connectionString) {
	throw new Error('Database connection string not provided. Set SUPABASE_DB_URL or DB_* env vars.');
}

// Supabase Postgres requires SSL. `rejectUnauthorized: false` is commonly used
// for Node environments when the CA is not available. If you manage CAs,
// adjust accordingly.
const pool = new Pool({
	connectionString,
	ssl: { rejectUnauthorized: false }
});

async function query(text, params) {
	const client = await pool.connect();
	try {
		const res = await client.query(text, params);
		return res;
	} finally {
		client.release();
	}
}

module.exports = {
	pool,
	query
};

