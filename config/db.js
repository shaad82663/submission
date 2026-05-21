const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "postgres",
  database: "mydb",
  user: "postgres",
  password: "postgres",
  host: "localhost",
  port: 5432,
  logging: false,
});

module.exports = sequelize;
