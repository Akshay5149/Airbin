const Home = require('../module/registration');

exports.getHome = (req, res, next) => {
  const registration = Home.fetchAll();
  res.render('home', { registration });
};

exports.getHomeDetails = (req, res, next) => {
  const registration = Home.fetchAll();
  res.render('home-list', { registration });
};

exports.getHomeDetailspage = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId, home => {
    if (!home) {
      res.redirect('/');
    }
    console.log('Home found:', home);
    res.render('details', {home : [home]});
  });
};

