import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminNavbar from '../AdminNavbar/AdminNavbar';
import "./AddNotifications.css"

const Notifications = () => {
    const navigate = useNavigate();
     const [formData, setFormData] = useState({
    notification: "",
    date:""
   
   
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
      data.append("notification", formData.notification);
      data.append("date", formData.date);
      
      
     
      // if (image) data.append("image", image);

      const res = await axios.post("http://127.0.0.1:8000/myapp/notification_post", data, {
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
    <div>
      <AdminNavbar/>
    <div className="noti-container">
      
      <form
        className="noti-form"
        onSubmit={handleSubmit}
       
      >
        <h2 className="noti-heading">Add Notification</h2>

        <input
          type="text"
          name="notification"
          placeholder="Notification"
          value={formData.notification}
          onChange={handleChange}
          className="noti-notification"
          required
        />


        <input
          type="date"
          name="date"
          placeholder="Date"
          value={formData.date}
          onChange={handleChange}
          className="noti-date"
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
    </div>
  )
}

export default Notifications