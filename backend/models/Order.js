const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userEmail: String,
  items: Array,
  total: Number,
  date: Date
});

module.exports = mongoose.model("Order", orderSchema);
