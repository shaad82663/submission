const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Order = require("./Order");

const OrderItem = sequelize.define(
  "OrderItem",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    orderId: {
      type: DataTypes.INTEGER,
      require: true,
    },
    productId: {
      type: DataTypes.NUMBER,
      require: true,
    },
    quantity: {
      type: DataTypes.INTEGER,
    },
    unitPrice: {
      type: DataTypes.INTEGER,
    },
  },
  {
    timestamps: true,
    tableName: "order_items",
  },
);
