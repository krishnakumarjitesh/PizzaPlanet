import React, { useEffect, useState } from "react";

const OrderDetails = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/order/latest");
        if (!response.ok) {
          throw new Error("Failed to fetch order details.");
        }
        const orderData = await response.json();
        setOrder(orderData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, []);

  if (loading) {
    return <p className="text-center text-lg">Loading order details...</p>;
  }

  if (error) {
    return <p className="text-center text-lg text-red-500">{error}</p>;
  }

  if (!order) {
    return <p className="text-center text-lg">No order found.</p>;
  }

  return (
    <div className="order-details-container min-h-screen  py-10">
      <h1 className="text-4xl font-bold text-center mb-6">Order Details</h1>
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Thank you for your order! 🎉
        </h2>
        <p className="text-lg text-green-600 mb-4">
          Your delicious pizzas are being prepared and will be delivered soon!
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Total Price: ${order.totalPrice.toFixed(2)}
        </h2>
        <h3 className="text-lg font-medium text-gray-800 mb-2">
          Ordered Items:
        </h3>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2 text-left text-gray-900">Pizza</th>
              <th className="px-4 py-2 text-center text-gray-900">Quantity</th>
              <th className="px-4 py-2 text-center text-gray-900">Price</th>
              <th className="px-4 py-2 text-center text-gray-900">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.itemId} className="border-b">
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderDetails;
