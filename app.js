const express = require("express");
const sequelize = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();
// import tables
require("./models/User");
require("./models/Product");
// require("./models/Order");
const userRouter = require("./routes/User");

const app = express();

app.use(express.json());
app.use("/api/v1", userRouter);
// routers

app.get("/", (req, res, next) => {
  res.send({ message: "hello" });
});

sequelize.sync().then(() => {
  console.log("db connected!");
  app.listen(process.env.PORT, () => {
    console.log(`App is running on port: ${process.env.PORT}`);
  });
});
