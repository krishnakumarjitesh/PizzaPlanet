import React from "react";


const Footer = () => {
  return (
    <div className="bottom-0 left-0 w-full h-[80px] bg-black shadow-3xl flex justify-center items-center">
    <h1 className="font-poppins font-semibold flex gap-3 items-center text-white">
      <span className="mr-1">© 2026 Delicious Pizza</span>
      <i
        className="fas fa-pizza-slice text-yellow-500 hover:text-yellow-300 transition duration-300 ease-in-out text-2xl"
        title="Pizza Slice"
      ></i>
      <i
        className="fas fa-heart text-red-500 hover:text-red-300 transition duration-300 ease-in-out text-2xl"
        title="Heart Icon"
      ></i>
      <span className="ml-1">All rights reserved.</span>
    </h1>
  </div>
  

  );
};

export default Footer;
