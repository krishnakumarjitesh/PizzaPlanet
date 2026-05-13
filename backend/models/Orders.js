const mongoose = require('mongoose');
const { Schema } = mongoose;

const OrderSchema = new Schema({
  items: [
    {
      itemId: { type: String, required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
    },
  ],
  totalPrice: { type: Number, required: true },
  orderDate: { type: Date, default: Date.now },
  userId: { type: String }, 
});

const Order = mongoose.model('Order', OrderSchema);
module.exports = Order;
