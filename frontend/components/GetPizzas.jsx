import React, { useState, useEffect } from 'react';

const GetPizzas = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch pizzas from the API when the component mounts
  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/item/');
        
        if (!response.ok) {
          throw new Error('Failed to fetch pizzas');
        }
        
        const data = await response.json();
        setPizzas(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  return (
    <div className="min-h-screen bg-red-600 text-white p-6">
      <h1 className="text-4xl font-bold mb-6">Pizza Menu</h1>
      {loading ? (
        <p className="text-xl">Loading pizzas...</p>
      ) : error ? (
        <p className="text-xl text-red-500">{error}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pizzas.map((pizza) => (
            <div key={pizza._id} className="bg-white p-4 rounded-lg shadow-lg text-gray-800">
              <img src={pizza.imageUrl} alt={pizza.name} className="w-full h-48 object-cover rounded-lg mb-4" />
              <h2 className="text-2xl font-semibold mb-2">{pizza.name}</h2>
              <p className="text-sm mb-2">{pizza.description}</p>
              <p className="font-bold mb-4">${pizza.price}</p>
              <p className="text-sm text-gray-500">{pizza.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GetPizzas;
