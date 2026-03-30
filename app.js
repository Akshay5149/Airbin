const express = require('express');
const bodyparser = require('body-parser');
const app = express();
const hostRouter = require('./router/hostRouter');
const userRouter = require('./router/userRouter');

const path = require("path");

app.use(express.static(path.join(__dirname, "public")));


app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(bodyparser.urlencoded({ extended: true }));
app.use(hostRouter);
app.use(userRouter);

app.listen(3000, () => {
  console.log("The Server are listen");
});