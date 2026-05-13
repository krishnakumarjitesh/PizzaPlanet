import React, { useState } from "react";
import link from "../assets/linkedin.png";
import git from "../assets/github.png";
import twit from "../assets/twitter.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [emailError, setEmailError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateEmail = () => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    setEmailError(isValid ? "" : "Invalid email address");
    return isValid;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateEmail()) {
      return;
    }
    console.log(formData);
    alert("Message sent!");
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="h-fit w-full flex flex-col justify-center items-center p-14 bg-tomato" id="contact">
      <h2 className="text-3xl font-semibold text-white mb-8">CONTACT US</h2>
      <div className="w-full max-w-6xl flex flex-wrap lg:flex-nowrap gap-8 bg-white p-6 rounded-lg shadow-lg">
        {/* Contact Form Section */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl font-semibold text-black mb-4">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full text-black border border-tomato rounded-lg p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full text-black border ${
                  emailError ? "border-red-500" : "border-tomato"
                } rounded-lg p-2`}
                required
              />
              {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-tomato text-black rounded-lg p-2 resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-500 text-white font-semibold py-2 rounded-lg hover:bg-red-600 transition duration-200"
            >
              Send
            </button>
          </form>
        </div>

        {/* Map Section */}
        <div className="w-full lg:w-1/2">

          <div className="w-full h-80 lg:h-full rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.29417274772!2d77.06889645!3d28.52728005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0227a6a573b5%3A0x3e8d870b04cf95e0!2sDelhi%2C%20India!5e0!3m2!1sen!2sin!4v1697034895116!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, objectFit: "cover" }}
              allowFullScreen=""
              loading="lazy"
              title="Google Maps Location"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Social Media Section */}
      <div className="flex gap-10 mt-10 shadow-3xl p-4 rounded-lg">
        <div className="social">
          <a href="https://www.linkedin.com/in/krishnakumarjitesh/" target="_blank" rel="noreferrer">
            <img src={link} alt="LinkedIn" width={40} className="hover:scale-125 transition-transform cursor-pointer" />
          </a>
        </div>
        <div className="social">
          <a href="https://github.com/krishnakumarjitesh" target="_blank" rel="noreferrer">
            <img src={git} alt="GitHub" width={40} className="hover:scale-125 transition-transform cursor-pointer" />
          </a>
        </div>
        <div className="social">
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <img src={twit} alt="Twitter" width={40} className="hover:scale-125 transition-transform cursor-pointer" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
