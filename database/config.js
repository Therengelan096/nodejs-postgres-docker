const {config} = require('./../config/config');

const databaseConfig = {
  username: config.dbUser,
  password: config.dbPassword,
  database: config.dbName,
  host: config.dbHost,
  port: Number(config.dbPort),
  dialect: 'postgres',
};

const missingConfig = Object.entries({
  DB_USER: databaseConfig.username,
  DB_PASSWORD: databaseConfig.password,
  DB_HOST: databaseConfig.host,
  DB_PORT: config.dbPort,
  DB_NAME: databaseConfig.database,
})
  .filter(([, value]) => !value)
  .map(([name]) => name);

if (missingConfig.length) {
  throw new Error(`Missing PostgreSQL configuration: ${missingConfig.join(', ')}`);
}

module.exports = {
  development: databaseConfig,
  production: databaseConfig,
};
