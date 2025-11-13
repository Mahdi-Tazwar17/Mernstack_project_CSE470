const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {type: String, required: true},
    imageUrl: {type: String, required: true},
    price: {type: String,required: true},
    quantity: {type: Number, required: true, default: 1},
    status: {type: String, enum: ["unavailable", "available"], required: true, default:"available"}
  });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;