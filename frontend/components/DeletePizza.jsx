import React, { useState, useEffect } from 'react';

const DeletePizza = () => {
  const [pizzas, setPizzas] = useState([]);
  const [selectedPizzaId, setSelectedPizzaId] = useState(null);

  useEffect(() => {
    // Fetch pizzas from the server
    const fetchPizzas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/item/'); // Adjust API endpoint if necessary
        const data = await response.json();
        setPizzas(data);
      } catch (error) {
        console.error('Error fetching pizzas:', error);
      }
    };

    fetchPizzas();
  }, []);

  const handleDelete = async () => {
    if (!selectedPizzaId) {
      alert('Please select a pizza to delete');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/item/delete/${selectedPizzaId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        alert('Pizza deleted successfully');
        // Refresh the pizza list after deletion
        const updatedPizzas = pizzas.filter((pizza) => pizza._id !== selectedPizzaId);
        setPizzas(updatedPizzas);
      } else {
        alert('Error deleting pizza');
      }
    } catch (error) {
      console.error('Error deleting pizza:', error);
      alert('Error deleting pizza');
    }
  };

  return (
    <div className="min-h-screen bg-red-600 text-white flex flex-col items-center justify-center py-10">
      <h1 className="text-4xl font-bold mb-8">Delete Pizza</h1>
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <select
          onChange={(e) => setSelectedPizzaId(e.target.value)}
          className="w-full mb-4 p-3 text-gray-700 rounded-lg"
        >
          <option value="" disabled selected>
            Select a Pizza to Delete
          </option>
          {pizzas.map((pizza) => (
            <option key={pizza._id} value={pizza._id}>
              {pizza.name}
            </option>
          ))}
        </select>
        <button
          onClick={handleDelete}
          className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition duration-300"
        >
          Delete Pizza
        </button>
      </div>
    </div>
  );
};

export default DeletePizza;
