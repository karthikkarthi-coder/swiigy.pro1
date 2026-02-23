// models/Restaurant.js
const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: String,
  image: String,
  location: String,
  offer: String,
  rating: Number,
  category: String
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
