import React from "react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { MdEmail, MdMarkEmailRead } from "react-icons/md";
// import emailjs from "emailjs-com"; // Commented out emailjs import

const Register = () => {
  const [user, setuser] = useState({
    Name: "",
    Email: "",
    Password: "",
  });
  const [isemailverify, setisemailverify] = useState(true); 
  const [code, setcode] = useState(""); 
  const [pass, setpass] = useState(false); 
  const [inputcode, setinputcode] = useState({
    code1: "",
    code2: "",
    code3: "",
    code4: "",
  });

  const navigate = useNavigate();

  // const Onchange = (e) => {
  //   setinputcode({ ...inputcode, [e.target.name]: e.target.value });
  // };

  useEffect(() => {
    // Commented out code generation
    // setcode(Math.floor(Math.random() * 10000));
  }, []);

  // const formcode = async () => {
  //   let x =
  //     inputcode.code1 * 1000 +
  //     inputcode.code2 * 100 +
  //     inputcode.code3 * 10 +
  //     inputcode.code4 * 1;
  //   return x;
  // };

  // const handleverify = async () => {
  //   const formed_code = await formcode();
  //   console.log(formed_code);
  //   console.log(code);
  //   if (formed_code == code) {
  //     console.log("Success");
  //     setpass(false);
  //     setisemailverify(true);
  //   }
  // };

  const handlesubmit = async () => {
    if (isemailverify) {
      const response = await fetch(
        `http://localhost:5000/api/auth/createuser`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            Email: user.Email,
            Password: user.Password,
            Name: user.Name,
          }),
        }
      );
      const json = await response.json();
      console.log(json);
      if (json.Check) {
        localStorage.setItem("token", json.authtoken);
        navigate("/");
      } else {
        alert(json.error);
      }
    } else {
      alert("Please verify Your Email");
    }
  };

  // const emailverify = () => {
  //   emailjs.init("VyjRnBemLCagAcdN3");
  //   emailjs
  //     .send("service_jssx3ep", "template_rikejva", {
  //       to_email: user.Email,
  //       to_name: "User",
  //       subject: "My Subject",
  //       message: `Hello, the verification code is : ${code} `,
  //     })
  //     .then(function (response) {
  //       console.log("Email sent successfully:", response);
  //       setpass(response.text);
  //       return true;
  //     })
  //     .catch(function (error) {
  //       console.error("Error sending email:", error);
  //     });
  // };

  const onchange = (e) => {
    setuser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-w-screen justify-center items-center flex">
      <div className="shadow-3xl p-10 my-[10vh]">
        <div className="w-full h-full mb-10 text-5xl font-poppins font-medium">
          <h2 className="text-center">Register</h2>
        </div>
        <div className="flex flex-col gap-10 font-poppins w-full py-4">
          <div className="bg-white text-black px-2 py-4 rounded-md flex gap-4 ">
            <h3 className="text-black">Name : </h3>
            <input
              type="text"
              name="Name"
              className="border-none bg-white"
              onChange={onchange}
            />
          </div>
          <div className="bg-white text-black px-2 py-4 rounded-md flex justify-around items-center">
            <h3 className="text-black">Email : </h3>
            <input
              type="text"
              name="Email"
              className="border-none bg-white"
              onChange={onchange}
            />
            {/* Removed email verification icons */}
          </div>
          {/* Removed email verification inputs */}
          <div className="bg-white px-2 py-4 rounded-md flex gap-2 ">
            <h3 className="text-black">Password :</h3>
            <input
              type="text"
              name="Password"
              className="border-none bg-white text-black w-fit focus:outline-0"
              onChange={onchange}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 my-4">
          <p className="text-sm font-poppins font-medium">
            Already have an account?
          </p>
          <a
            onClick={() => navigate("/login")}
            className="text-sm font-poppins hover:text-red-400 font-medium cursor-pointer"
          >
            Login
          </a>
        </div>
        <div className="flex justify-center">
          <button
            className="shadow-3xl font-medium font-poppins mt-5 text-xl px-4 py-2 bg-yellow-500 rounded-md hover:bg-red-400 hover:text-black transition-transform"
            onClick={() => handlesubmit()}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
