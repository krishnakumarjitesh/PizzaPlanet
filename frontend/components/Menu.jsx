import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import './styles.css';

const Menu = () => {
  const [pizzas, setPizzas] = useState({
    mostPopular: [],
    vegetarian: [],
    nonVegetarian: [],
  });
  const [selectedQuantities, setSelectedQuantities] = useState({});

  useEffect(() => {
    // Fetch pizza data from the backend
    const fetchPizzas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/item/');
        const pizzaData = await response.json();

        const mostPopular = pizzaData.filter(pizza => pizza.category === 'Popular');
        const vegetarian = pizzaData.filter(pizza => pizza.category === 'Veg');
        const nonVegetarian = pizzaData.filter(pizza => pizza.category === 'NonVeg');

        setPizzas({
          mostPopular,
          vegetarian,
          nonVegetarian,
        });
      } catch (error) {
        console.error('Error fetching pizzas:', error);
      }
    };

    fetchPizzas();
  }, []);

  const handleQuantityChange = (pizzaId, value) => {
    if (value < 1) value = 1; // Ensure minimum value is 1
    setSelectedQuantities(prevState => ({
      ...prevState,
      [pizzaId]: value,
    }));
  };

  const handleAddToCart = async (pizzaId) => {
    const quantity = selectedQuantities[pizzaId] || 1;
    const pizza = pizzas.mostPopular.concat(pizzas.vegetarian, pizzas.nonVegetarian).find(pizza => pizza._id === pizzaId);
    const cartItem = { itemId: pizza._id, name: pizza.name, price: pizza.price, quantity };
    
    try {
      await fetch('http://localhost:5000/api/item/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cartItem),
      });

      console.log(`Added ${quantity} ${pizza.name} to cart.`);
      alert(`Added ${quantity} ${pizza.name} to cart.`);
    } catch (error) {
      console.error('Error adding item to cart:', error);
    }
  };

  const handleBuyNow = (pizzaId) => {
    const quantity = selectedQuantities[pizzaId] || 1;
    console.log(`Proceeding to checkout with ${quantity} ${pizzaId}.`);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="menu-container py-10 bg-tomato">
      {/* Most Popular Pizzas */}
      <div className="most-popular mb-12">
        <h3 className="text-2xl text-center font-semibold text-white mb-6">Most Popular Pizzas</h3>
        <div className="overflow-hidden px-4">
          <Slider {...sliderSettings}>
            {pizzas.mostPopular.map((pizza) => (
              <div key={pizza._id} className="pizza-item pizza-card-spacing bg-yellow-500 shadow-lg rounded-lg flex flex-col justify-between h-[470px]  p-6 relative">
                <img 
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-center mb-2">{pizza.name}</h3>
                <p className="text-center mb-2 text-gray-700">{pizza.description}</p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-900 ml-4">${pizza.price}</span>
                  <div className="flex items-center">
                    <span className="block text-sm text-white mr-2">Qty:</span>
                    <input
                      type="number"
                      value={selectedQuantities[pizza._id] || 1}
                      min="1"
                      onChange={(e) => handleQuantityChange(pizza._id, e.target.value)}
                      className="w-16 p-2 text-black border border-gray-300 rounded text-center"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mt-8">
                  <button
                    onClick={() => handleAddToCart(pizza._id)}
                    className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 w-full mb-2"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleBuyNow(pizza._id)}
                    className="bg-green-500 text-white py-2 px-4 mx-4 rounded-md hover:bg-green-600 w-full mb-2"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Vegetarian Pizzas */}
      <div className="vegetarian mb-12">
        <h3 className="text-2xl text-center font-semibold text-white mb-6">Vegetarian Pizzas</h3>
        <div className="overflow-hidden px-4">
          <Slider {...sliderSettings}>
            {pizzas.vegetarian.map((pizza) => (
              <div key={pizza._id} className="pizza-item bg-[#fbbd4f] shadow-lg rounded-lg mx-2 my-4 flex flex-col justify-between h-[450px] p-4 relative">
                <img
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-center mb-2">{pizza.name}</h3>
                <p className="text-center mb-2 text-gray-700">{pizza.description}</p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-900 ml-4">${pizza.price}</span>
                  <div className="flex items-center">
                    <span className="block text-sm text-white mr-2">Qty:</span>
                    <input
                      type="number"
                      value={selectedQuantities[pizza._id] || 1}
                      min="1"
                      onChange={(e) => handleQuantityChange(pizza._id, e.target.value)}
                      className="w-16 p-2 text-black border border-gray-300 rounded text-center"
                    />
                  </div>
                </div>
                <div className="flex justify-between items-center mt-8">
                  <button
                    onClick={() => handleAddToCart(pizza._id)}
                    className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 w-full mb-2"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleBuyNow(pizza._id)}
                    className="bg-green-500 text-white py-2 px-4 mx-4 rounded-md hover:bg-green-600 w-full mb-2"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Non-Vegetarian Pizzas */}
      <div className="non-vegetarian mb-12">
        <h3 className="text-2xl text-center font-semibold text-white mb-6">Non-Vegetarian Pizzas</h3>
        <div className="overflow-hidden px-4">
          <Slider {...sliderSettings}>
            {pizzas.nonVegetarian.map((pizza) => (
              <div key={pizza._id} className="pizza-item bg-yellow-400 shadow-lg rounded-lg mx-2 my-4 flex flex-col justify-between h-[450px] p-4 relative">
                <img
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-center mb-2">{pizza.name}</h3>
                <p className="text-center mb-2 text-gray-700">{pizza.description}</p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-900 ml-4">${pizza.price}</span>
                  <div className="flex items-center">
                    <span className="block text-sm text-white mr-2">Qty:</span>
                    <input
                      type="number"
                      value={selectedQuantities[pizza._id] || 1}
                      min="1"
                      onChange={(e) => handleQuantityChange(pizza._id, e.target.value)}
                      className="w-16 p-2 text-black border border-gray-300 rounded text-center"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mt-8">
                  <button
                    onClick={() => handleAddToCart(pizza._id)}
                    className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 w-full mb-2"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleBuyNow(pizza._id)}
                    className="bg-green-500 text-white py-2 px-4 mx-4 rounded-md hover:bg-green-600 w-full mb-2"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Menu;
