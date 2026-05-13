const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Order = require('../models/Orders');

// Create a new order from cart items
router.post('/order', async (req, res) => {
  try {
    // Fetch all items from the cart
    const cartItems = await Cart.find();

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty!" });
    }

    // Calculate total price
    const totalPrice = cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);

    // Create a new order
    const order = new Order({
      items: cartItems.map(item => ({
        itemId: item.itemId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice,
      userId: req.body.userId || null, // Optional user ID
    });

    // Save the order
    await order.save();

    // Clear the cart
    await Cart.deleteMany();

    res.status(201).json({ message: "Order placed successfully!", order });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Failed to place order", error });
  }
});

module.exports = router;

// Get the latest order
router.get("/latest", async (req, res) => {
  try {
    const latestOrder = await Order.findOne().sort({ orderDate: -1 }); // Sort by date to get the latest order
    if (!latestOrder) {
      return res.status(404).json({ message: "No orders found." });
    }
    res.status(200).json(latestOrder);
  } catch (error) {
    console.error("Error fetching latest order:", error);
    res.status(500).json({ message: "Failed to fetch latest order." });
  }
});

module.exports = router;
