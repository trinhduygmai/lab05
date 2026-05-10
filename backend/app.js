require('dotenv').config();

const express = require("express");
const bodyParser = require("body-parser");

const UserRoute = require("./routes/user.routes.js");
const ToDoRoute = require('./routes/todo.routes.js');

const app = express();

app.use(bodyParser.json());

app.use("/", UserRoute);
app.use("/", ToDoRoute);

module.exports = app;