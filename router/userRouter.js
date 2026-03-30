const express = require('express');
const userRouter = express.Router();
const user = require("../controller/user");

userRouter.get("/", user.getHome);
userRouter.get("/home-list", user.getHomeDetails);
userRouter.get("/home/:homeId", user.getHomeDetailspage);

module.exports = userRouter;