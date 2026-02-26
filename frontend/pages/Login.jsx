import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/posts/login",
        data
      );

      console.log(response.data);

      // reset form
      setData({
        email: "",
        password: "",
      });


      setTimeout(() => {
        navigate("/admin")
      }, 2000)


    } catch (error) {
      console.log(error);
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
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            value={data.email}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            value={data.password}
          />
          <div className="hasAccount">
            <p>Don't have an account? </p>
            <Link to="/register">Register</Link>
          </div>
          <button>Login</button>
        </form>
      </div>
    </>
  );
}
