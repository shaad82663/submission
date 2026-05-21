const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      require: true,
    },
    totalAmount: {
      type: DataTypes.NUMBER,
    },
    status: {
      type: DataTypes.ENUM("pending", "confirmed", "cancelled"),
    },
  },
  {
    timestamps: true,
    tableName: "orders",
  },
);

Order.belongsTo(User);
