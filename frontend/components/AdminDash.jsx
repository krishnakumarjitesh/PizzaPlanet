import React from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';

const AdminDash = () => {
  const navigate = useNavigate();

  const handleAddPizza = () => {
    navigate('/admin/addpizza');
  };

  const handleUpdatePizza = () => {
    navigate('/admin/updatepizza');
  };

  const handleDeletePizza = () => {
    navigate('/admin/deletepizza');
  };

  const handleShowPizzas = () => {
    navigate('/admin/pizzas');
  };

  return (
    <div className="min-h-screen bg-red-600 text-white flex flex-col items-center justify-center py-10">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
      <div className="space-y-4 ">
        <button
          className="bg-white text-red-600 py-2 px-6 rounded-lg shadow-md hover:bg-gray-100"
          onClick={handleAddPizza}
        >
          Insert Pizza
        </button>
        <button
          className="bg-white text-red-600 py-2 px-6 rounded-lg shadow-md hover:bg-gray-100"
          onClick={handleUpdatePizza}
        >
          Update Pizza
        </button>
        <button
          className="bg-white text-red-600 py-2 px-6 rounded-lg shadow-md hover:bg-gray-100"
          onClick={handleDeletePizza}
        >
          Delete Pizza
        </button>
        <button
          className="bg-white text-red-600 py-2 px-6 rounded-lg shadow-md hover:bg-gray-100"
          onClick={handleShowPizzas}
        >
          Show Pizzas
        </button>
      </div>
    </div>
  );
};

export default AdminDash;
