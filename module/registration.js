const registration = [];

module.exports = class Home {
  constructor(housename, price, location, rating, photourl, describe) {
    this.housename = housename;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photourl = photourl;
    this.describe = describe;
  }
  save() {
    this.id = Math.random().toString();
    registration.push(this);
    return this;
  }

  static fetchAll() {
    return registration;
  }

  static findById(id ,callback) {
    const homes = this.fetchAll();
    const home = homes.find(ho => ho.id === id);
     callback(home);
  }
};

module.exports.registration = registration;