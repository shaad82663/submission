const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Product = sequelize.define(
  "Product",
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
    description: {
      type: DataTypes.STRING,
      require: true,
    },
    price: {
      type: DataTypes.NUMBER,
      require: true,
    },
    stock: {
      type: DataTypes.INTEGER,
      require: true,
    },
    category: {
      type: DataTypes.STRING,
      require: true,
    },
  },
  {
    timestamps: true,
    tableName: "products",
  },
);
