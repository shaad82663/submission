const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const UserModel = require("../models/User");

router.post("/register", async (req, res, next) => {
  const { name, email, password } = req.body;
  const existingUser = await UserModel.findOne({ where: { email } });
  if (existingUser) {
    return res.status(400).send({ message: "User exisrs" });
  }
  const hash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    name: name,
    email: email,
    password: hash,
  });

  const token = await jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    {
      expiresIn: "7d",
    },
  );

  res.status(201).send({ message: "created", token });
});

router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ where: { email } });
  if (!user) {
    return res.status(404).send({ message: "User does not exist" });
  }
  const isMatched = await bcrypt.compare(password, user.password);
  if (!isMatched) {
    return res.status(401).send({ message: "User not found" });
  }
  const token = await jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    {
      expiresIn: "7d",
    },
  );
  res.status(201).send({ message: "Logged in", token });
});

module.exports = router;
