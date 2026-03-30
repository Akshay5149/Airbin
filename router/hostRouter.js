const express = require('express');
const hostRouter = express.Router();
const host = require('../controller/host');

hostRouter.get("/add-home", host.getAddHome);
hostRouter.post("/add-home", host.postAddHome);

hostRouter.get('/host-home', host.getHostHome);

module.exports = hostRouter;
