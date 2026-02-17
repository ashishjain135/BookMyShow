const express = require("express");
const User = require("../models/userModel");
const userRouter = express.Router();
// Register a user
const {registerUser, loginUser} = require("../controllers/user.Controllers");

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

module.exports = userRouter;