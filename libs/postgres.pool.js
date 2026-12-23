const { Pool } = require('pg');
const { config } = require('../config/config');

const requiredConfig = {
  DB_USER: config.dbUser,
  DB_PASSWORD: config.dbPassword,
  DB_HOST: config.dbHost,
  DB_PORT: config.dbPort,
  DB_NAME: config.dbName,
};
const missingConfig = Object.entries(requiredConfig)
  .filter(([, value]) => !value)
  .map(([name]) => name);

if (missingConfig.length) {
  throw new Error(`Missing PostgreSQL configuration: ${missingConfig.join(', ')}`);
}

const pool = new Pool({
  user: config.dbUser,
  password: config.dbPassword,
  host: config.dbHost,
  port: Number(config.dbPort),
  database: config.dbName,
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

module.exports = pool;
