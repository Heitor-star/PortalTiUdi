const { Pool } = require('pg');
require('dotenv').config();

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL não definida!');
    process.exit(1);
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 20000, // 20 segundos
    idleTimeoutMillis: 30000, // 30 segundos
    max: 10 // Limite de conexões simultâneas
});

pool.on('error', (err) => {
    console.error('Erro no pool de conexão:', err.message, err.stack);
});

module.exports = {
    query: (text, params) => pool.query(text, params)
};