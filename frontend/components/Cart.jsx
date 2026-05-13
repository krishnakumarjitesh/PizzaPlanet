import React, { useState, useEffect } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  // Fetch cart items
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/item/cart");
        const cartData = await response.json();
        setCart(cartData);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      }
    };

    fetchCart();
  }, []);

  // Remove item from cart
  const handleRemove = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/item/cart/${id}`, {
        method: "DELETE",
      });
      setCart(cart.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  // Handle order
  const handleOrder = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/order/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
  
      if (response.ok) {
        alert("Order placed successfully!");
        window.location.href = "/order-success";
      } else {
        alert("Failed to place order.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };
  

  // Calculate total price
  const calculateTotal = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <div className="cart-container min-h-screen bg-tomato py-10 text-white">
      <h1 className="text-4xl font-bold text-center mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-center text-lg">Your cart is empty!</p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-4 py-2 text-left text-gray-900">Pizza</th>
                <th className="px-4 py-2 text-center text-gray-900">
                  Quantity
                </th>
                <th className="px-4 py-2 text-center text-gray-900">Price</th>
                <th className="px-4 py-2 text-center text-gray-900">Total</th>
                <th className="px-4 py-2 text-center text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="px-4 py-2 text-gray-900">{item.name}</td>
                  <td className="px-4 py-2 text-center text-gray-900">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-2 text-center text-gray-900">
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-2 text-center text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between mt-4">
            <h2 className="text-xl font-bold text-gray-900">
              Total: ${calculateTotal()}
            </h2>
            <button
              onClick={handleOrder}
              className="bg-green-500 text-white py-2 px-6 rounded hover:bg-green-600"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
