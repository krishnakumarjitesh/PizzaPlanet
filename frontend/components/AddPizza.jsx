import React, { useState } from 'react';

const AddPizza = () => {
  const [pizza, setPizza] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imageUrl: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPizza({ ...pizza, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/item/addpizza', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pizza)
      });

      if (response.ok) {
        alert('Pizza added successfully');
      } else {
        alert('Error adding pizza');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error adding pizza');
    }
  };

  return (
    <div className="min-h-screen bg-red-600 text-white flex flex-col items-center justify-center py-10">
      <h1 className="text-4xl font-bold mb-8">Add New Pizza</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <input
          type="text"
          name="name"
          value={pizza.name}
          onChange={handleChange}
          placeholder="Pizza Name"
          className="w-full mb-4 p-3 text-gray-700 rounded-lg"
          required
        />
        <input
          type="text"
          name="description"
          value={pizza.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full mb-4 p-3 text-gray-700 rounded-lg"
          required
        />
        <input
          type="number"
          name="price"
          value={pizza.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full mb-4 p-3 text-gray-700 rounded-lg"
          required
        />
        <input
          type="text"
          name="category"
          value={pizza.category}
          onChange={handleChange}
          placeholder="Category"
          className="w-full mb-4 p-3 text-gray-700 rounded-lg"
          required
        />
        <input
          type="text"
          name="imageUrl"
          value={pizza.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full mb-4 p-3 text-gray-700 rounded-lg"
          required
        />
        <button
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition duration-300"
        >
          Add Pizza
        </button>
      </form>
    </div>
  );
};

export default AddPizza;
