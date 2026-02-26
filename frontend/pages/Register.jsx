import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = async (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://10.10.86.129:5000/posts/register",
        data
      );

      console.log(response.data);

      localStorage.setItem("admin", "true");

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 2000,
        showConfirmButton: false
      });
      
      // navigate to admin after successful login
      setTimeout(() => {
        navigate("/admin");
      }, 2000);
      

      // set data to empty state
      setData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.log(error);
      // alert(error)
    }
  };
  return (
    <>
      <div className="formWrapper">
        <form onSubmit={handleSubmit}>
          <div className="formHeader">
            <h1>Welcome Back</h1>
          </div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="userInput"
            onChange={handleChange}
            value={data.name}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="userInput"
            onChange={handleChange}
            value={data.email}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="userInput"
            onChange={handleChange}
            value={data.password}
          />
          <div className="hasAccount">
            <p>Already have an account?</p>
            <Link to="/login">Login</Link>
          </div>
          <button className="submitBtn">Register</button>
        </form>
      </div>
    </>
  );
}

// import axios from "axios";
// import React, { useState } from "react";

// export default function Register() {
//   const [data, setData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setData({
//       ...data,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post(
//         "http://10.10.86.129:5000/register",
//         data
//       );

//       console.log(response.data);
//       alert(response.data.message);

//       // reset form
//       setData({
//         name: "",
//         email: "",
//         password: "",
//       });

//     } catch (error) {
//       alert(error.response?.data?.message || "Server Error");
//     }
//   };

//   return (
//     <div className="formWrapper">
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           className="userInput"
//           onChange={handleChange}
//           value={data.name}
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           className="userInput"
//           onChange={handleChange}
//           value={data.email}
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="userInput"
//           onChange={handleChange}
//           value={data.password}
//         />
//         <button className="submitBtn">Submit</button>
//       </form>
//     </div>
//   );
// }
