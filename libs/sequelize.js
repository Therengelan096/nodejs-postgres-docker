const {Sequelize} = require('sequelize');
const {config} = require('../config/config');
const setupModels = require('../database/models');

const requiredConfig = {
  DB_USER: config.dbUser,
  DB_PASSWORD: config.dbPassword,
  DB_HOST: config.dbHost,
  DB_PORT: config.dbPort,
  DB_NAME: config.dbName,
};

const sequelize = new Sequelize(
  requiredConfig.DB_NAME,
  requiredConfig.DB_USER,
  requiredConfig.DB_PASSWORD,
  {
    dialect: 'postgres',
    host: requiredConfig.DB_HOST,
    port: Number(requiredConfig.DB_PORT),
    logging: config.env === 'dev' ? console.log : false,
  }
);

setupModels(sequelize);

module.exports = sequelize;
