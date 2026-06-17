const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userEmail: String,
  name: String,
  price: Number
});

module.exports = mongoose.model("CartItem", cartSchema);
