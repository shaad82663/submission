const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      require: true,
    },
    password: {
      type: DataTypes.STRING,
      require: true,
    },
    email: {
      type: DataTypes.STRING,
      require: true,
      unique: true,
      validate: {
        isEmail: {
          msg: "Must be a valid email address", // Custom error message
        },
        notEmpty: true,
      },
    },
  },
  {
    timestamps: true,
    tableName: "users",
  },
);

module.exports = User;
