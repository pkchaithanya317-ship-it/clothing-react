import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from '../Navbar/Navbar';

const Registration = () => {
    const navigate = useNavigate();
     const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email:"",
    address:"",
    city:"",
    pincode:"",
    username:"",
    password:""
   
    });
   

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phone", formData.phone);
      
      data.append("address", formData.address);
      data.append("email", formData.email);
      data.append("city", formData.city);
      data.append("pincode", formData.pincode);
      data.append("username", formData.username);
      data.append("password", formData.password);
     
      // if (image) data.append("image", image);

      const res = await axios.post("http://127.0.0.1:8000/myapp/registration_post", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status) {
        alert(res.data.message || "Successfully Registered");
        // navigate("/");
        // setFormData({ name: "",phone:"", address:"",email: "",city:"",pincode:"", username:"",password:""});
        
        console.log(res.data)
        // window.location="/";
         navigate("/Login");
        // setImage(null);
      } else {
        alert(res.data.message || "failed!");
                 navigate("/Login");

      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "failed. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      <Navbar/>
      <form
        className=""
        onSubmit={handleSubmit}
       
      >
        <h2 className="">Register</h2>

        <input
          type="text"
          name="name"
          placeholder="Name..."
          value={formData.name}
          onChange={handleChange}
          className=""
          required
        />


        <input
          type="tel"
          name="phone"
          placeholder="Phone..."
          value={formData.phone}
          onChange={handleChange}
          className=""
        />
        
        <input
          type="text"
          name="address"
          placeholder="Address..."
          value={formData.address}
          onChange={handleChange}
          className=""
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email..."
          value={formData.email}
          onChange={handleChange}
          className=""
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City..."
          value={formData.city}
          onChange={handleChange}
          className=""
          required
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode..."
          value={formData.pincode}
          onChange={handleChange}
          className=""
          required
        />

        <input
          type="username"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className=""
          required
       />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className=""
          required
        />


        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white p-3 rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  )
}

export default Registration