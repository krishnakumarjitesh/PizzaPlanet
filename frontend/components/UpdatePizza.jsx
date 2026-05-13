import React, { useState, useEffect } from 'react';

const UpdatePizza = () => {
  const [pizzas, setPizzas] = useState([]);
  const [selectedPizza, setSelectedPizza] = useState(null);

  useEffect(() => {
    // Fetch pizzas from the server
    const fetchPizzas = async () => {
      const response = await fetch('http://localhost:5000/api/item/');
      const data = await response.json();
      setPizzas(data);
    };

    fetchPizzas();
  }, []);

  const handleSelectPizza = (e) => {
    const pizzaId = e.target.value;
    const pizza = pizzas.find(pizza => pizza._id === pizzaId);
    setSelectedPizza(pizza);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedPizza({ ...selectedPizza, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:5000/api/item/updateItem/${selectedPizza._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(selectedPizza)
      });

      if (response.ok) {
        alert('Pizza updated successfully');
      } else {
        alert('Error updating pizza');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error updating pizza');
    }
  };

  return (
    <div className="min-h-screen bg-red-600 text-white flex flex-col items-center justify-center py-10">
      <h1 className="text-4xl font-bold mb-8">Update Pizza</h1>
      <select
        onChange={handleSelectPizza}
        className="mb-4 p-3 text-gray-700 rounded-lg"
      >
        <option value="">Select Pizza to Update</option>
        {pizzas.map((pizza) => (
          <option key={pizza._id} value={pizza._id}>
            {pizza.name}
          </option>
        ))}
      </select>

      {selectedPizza && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
          <input
            type="text"
            name="name"
            value={selectedPizza.name}
            onChange={handleChange}
            className="w-full mb-4 p-3 text-gray-700 rounded-lg"
            required
          />
          <input
            type="text"
            name="description"
            value={selectedPizza.description}
            onChange={handleChange}
            className="w-full mb-4 p-3 text-gray-700 rounded-lg"
            required
          />
          <input
            type="number"
            name="price"
            value={selectedPizza.price}
            onChange={handleChange}
            className="w-full mb-4 p-3 text-gray-700 rounded-lg"
            required
          />
          <input
            type="text"
            name="category"
            value={selectedPizza.category}
            onChange={handleChange}
            className="w-full mb-4 p-3 text-gray-700 rounded-lg"
            required
          />
          <input
            type="text"
            name="imageUrl"
            value={selectedPizza.imageUrl}
            onChange={handleChange}
            className="w-full mb-4 p-3 text-gray-700 rounded-lg"
            required
          />
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition duration-300"
          >
            Update Pizza
          </button>
        </form>
      )}
    </div>
  );
};

export default UpdatePizza;
