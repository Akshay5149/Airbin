const Home = require('../module/registration');

exports.getAddHome = (req, res, next) => {
  res.render('add-home');
};

exports.postAddHome = (req, res, next) => {
  console.log(req.body);
  const newHome = new Home(
    req.body.housename,
    req.body.price,
    req.body.location,
    req.body.rating,
    req.body.photourl,
    req.body.describe
  );
  newHome.save();
  res.render('SuccessFul');
};

exports.getHomeList = (req, res, next) => {
  const registration = Home.fetchAll();
  res.render('home-list', { registration });
};

exports.getHostHome = (req, res, next) => {
  const registration = Home.fetchAll();
  res.render('host-home', { registration });
};

