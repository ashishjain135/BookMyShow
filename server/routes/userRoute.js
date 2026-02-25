const express = require("express");
const User = require("../models/userModel");
const userRouter = express.Router();
// Register a user
const {registerUser, loginUser, getCurrentUser} = require("../controllers/user.Controllers");
const auth = require("../middlewares/authMiddleware");


userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);


userRouter.get("/get-current-user",auth, getCurrentUser);


module.exports = userRouter;