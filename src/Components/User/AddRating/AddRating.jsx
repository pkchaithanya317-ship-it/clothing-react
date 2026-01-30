import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";

// import "./AddNotifications.css"
import Navbar from '../Navbar/Navbar';

const AddRating = () => {
    const navigate = useNavigate();
     const [formData, setFormData] = useState({
   
    date:"",
    review:"",
    rating:""
   
   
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
     data.append("lid",localStorage.getItem('lid'));
      data.append("pid", id);
      data.append("date", formData.date);
      data.append("review", formData.review);
      data.append("rating", formData.rating);
      
      
      
     
      // if (image) data.append("image", image);

      const res = await axios.post("http://127.0.0.1:8000/myapp/add_rating", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status) {
        alert(res.data.message || "Added");
        // navigate("/");
        // setFormData({ name: "",phone:"", address:"",email: "",city:"",pincode:"", username:"",password:""});
        
        console.log(res.data)
        // window.location="/";
         navigate("/Notifications");
        // setImage(null);
      } 
      else {
        alert(res.data.message || "failed!");
                 navigate("/ViewNotification");

      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "failed. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="noti-container">
      <Navbar/>
      <form
        className="noti-form"
        onSubmit={handleSubmit}
       
      >
        <h2 className="noti-heading">Add Rating</h2>

        
        <input
          type="date"
          name="date"
          placeholder="Date"
          value={formData.date}
          onChange={handleChange}
          className=""
        />

        <span
            key={starValue}
            onClick={() => setRating(starValue)}
            style={{
              cursor: "pointer",
              fontSize: "2rem",
              color: starValue <= rating ? "gold" : "gray",
            }}
          >
            ★
          </span>

        <input
          type="text"
          name="review"
          placeholder="review"
          value={formData.review}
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
          {loading ? "Adding..." : "Add"}
        </button>
      </form>
    </div>
  )
}

export default AddRating