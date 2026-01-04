
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  quantity: Number,
  price: Number
});

module.exports = mongoose.model('Product', ProductSchema);
