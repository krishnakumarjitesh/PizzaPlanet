const express=require('express');
const Cart = require('../models/Cart');
const router = express.Router();

// Get cart items
router.get('/cart', async (req, res) => {
  try {
    const cartItems = await Cart.find();
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart items', error });
  }
});

// Add item to the cart
router.post('/cart', async (req, res) => {
  try {
    const { itemId, name, price, quantity } = req.body;
    const cartItem = await Cart.findOne({ itemId });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      const newCartItem = new Cart({ itemId, name, price, quantity });
      await newCartItem.save();
    }

    res.status(201).json({ message: 'Item added to cart' });
  } catch (error) {
    res.status(500).json({ message: 'Error adding item to cart', error });
  }
});

// Remove item from the cart
router.delete('/cart/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Cart.findByIdAndDelete(id);
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: 'Error removing item from cart', error });
  }
});
module.exports=router;