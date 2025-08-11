const express = require("express");
const routes = express.Router();
const {verifyJWT} = require("./../middleware/verifyAuth.middleware");
const {getProfile} = require("./../controller/dashboard.controller")


routes.get("/",verifyJWT,getProfile);

module.exports = routes;