import React, { useState } from "react";
import logo1 from "../assets/logo1.jpg";
import profile from "../assets/man.png";
import adminprofile from "../assets/profile.png";
import Wrapper from "./Wrapper";
import { useNavigate } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [hidden, sethidden] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const toggleDropdown = () => sethidden(!hidden);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isadmin");
    navigate("/login");
  };

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const handleMicClick = () => console.log("Mic clicked");

  return (
    <Wrapper>
      <div className="flex justify-between my-5 items-center font-poppins">
        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {menuOpen ? (
              <XMarkIcon className="h-8 w-8 text-white" />
            ) : (
              <Bars3Icon className="h-8 w-8 text-white" />
            )}
          </button>
        </div>

        {/* Logo */}
        <div
          className="flex gap-2 items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo1} alt="logo" className="h-10" />
          <h1 className="text-3xl text-white font-Dmsans font-bold">
            Delicious Pizza
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-10 justify-center items-center">
          <ul className="flex gap-10 items-center">
            <li
              className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Home
            </li>
            <li
              className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
              onClick={() => {
                if (localStorage.getItem("token")) {
                  navigate("/menu"); // Navigate to the Menu page if logged in
                } else {
                  navigate("/login"); // Redirect to Login page if not logged in
                }
                setMenuOpen(false); // Close the mobile menu
              }}
            >
              Menu
            </li>

            <li
              className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
              onClick={() =>
                document
                  .getElementById("about")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Services
            </li>
            <li
              className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact
            </li>
          </ul>
        </nav>

        {/* Mobile Navigation Menu */}
        {menuOpen && (
          <nav className="absolute top-16 left-0 w-full bg-red-500 text-white z-50 md:hidden">
            <ul className="flex flex-col gap-4 items-center py-4">
              <li
                className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
                onClick={() => {
                  navigate("/");
                  setMenuOpen(false);
                }}
              >
                Home
              </li>
              <li
                className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
                onClick={() => {
                  if (localStorage.getItem("token")) {
                    navigate("/menu"); // Navigate to the Menu page if logged in
                  } else {
                    navigate("/login"); // Redirect to Login page if not logged in
                  }
                  setMenuOpen(false); // Close the mobile menu
                }}
              >
                Menu
              </li>

              <li
                className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
                onClick={() => {
                  document
                    .getElementById("about")
                    .scrollIntoView({ behavior: "smooth" });
                  setMenuOpen(false);
                }}
              >
                Services
              </li>
              <li
                className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
                onClick={() => {
                  document
                    .getElementById("contact")
                    .scrollIntoView({ behavior: "smooth" });
                  setMenuOpen(false);
                }}
              >
                Contact
              </li>
            </ul>
          </nav>
        )}

        {/* Search Input for Logged-In Users */}
        {localStorage.getItem("token") && (
          <div className="relative hidden md:flex items-center">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search pizzas..."
              className="px-4 py-2 rounded-md bg-white text-black w-60 placeholder:text-gray-500"
            />
            <button
              onClick={() => {
                if (
                  window.SpeechRecognition ||
                  window.webkitSpeechRecognition
                ) {
                  const SpeechRecognition =
                    window.SpeechRecognition || window.webkitSpeechRecognition;
                  const recognition = new SpeechRecognition();
                  recognition.lang = "en-US";
                  recognition.continuous = false;

                  recognition.start();

                  recognition.onresult = (event) => {
                    const speechResult = event.results[0][0].transcript;
                    setSearchTerm(speechResult);
                  };

                  recognition.onerror = (event) => {
                    console.error("Speech recognition error:", event.error);
                    alert("Speech recognition error. Please try again.");
                  };
                } else {
                  alert("Voice search is not supported in your browser.");
                }
              }}
              className="absolute right-2 text-blue-500"
            >
              <i className="fas fa-microphone"></i>
            </button>
          </div>
        )}

        {/* Cart Icon */}
        {localStorage.getItem("token") && (
          <div
            className="font-medium font-poppins hover:text-yellow-300 cursor-pointer flex items-center gap-2"
            onClick={() => navigate("/cart")}
          >
            <ShoppingCartIcon className="h-8 w-8 text-white hover:text-yellow-300" />
          </div>
        )}

        {/* Login / Profile Dropdown */}
        {!localStorage.getItem("token") ? (
          <div>
            <button
              className="shadow-3xl font-medium font-poppins px-4 py-2 bg-orange-600 rounded-md hover:bg-red-400 hover:text-black transition-transform"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        ) : (
          <div className="">
            <div
              className="shadow-3xl cursor-pointer w-fit font-medium font-poppins px-4 py-2 bg-green rounded-md hover:bg-red-400 hover:text-black transition-transform"
              onClick={toggleDropdown}
            >
              {localStorage.getItem("isadmin") ? (
                <img src={adminprofile} alt="profile" className="h-10" />
              ) : (
                <img src={profile} alt="profile" className="h-10" />
              )}
            </div>
            {hidden ? (
              ""
            ) : (
              <div className="absolute my-5 p-4 shadow-3xl bg-yellow-500 z-10 rounded-md">
                <ul className="flex flex-col gap-2">
                  <li
                    className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
                    onClick={() => navigate("/profile")}
                  >
                    Profile
                  </li>
                  <li
                    className="font-medium font-poppins hover:text-yellow-300 cursor-pointer"
                    onClick={handleLogout}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </Wrapper>
  );
};

export default Navbar;
