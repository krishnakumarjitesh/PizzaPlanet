const mongoose = require('mongoose');
const { Schema } = mongoose;

const CartSchema = new Schema({
  itemId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const Cart = mongoose.model('Cart', CartSchema);
module.exports=Cart;
