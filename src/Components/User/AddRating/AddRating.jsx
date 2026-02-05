import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../Navbar/Navbar";


const AddRating = () => {
  const { id } = useParams(); // product ID
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    review: "",
    rating: 0,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStarClick = (starValue) => {
    setFormData({ ...formData, rating: starValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.rating) {
      alert("Please select a rating");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append("lid", localStorage.getItem("lid"));
      data.append("pid", id);
      data.append("date", formData.date);
      data.append("review", formData.review);
      data.append("rating", formData.rating);

      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/add_rating/",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.status) {
        alert(res.data.message || "Rating added successfully!");
        navigate("/ViewOrder"); // redirect back

      } else {
        alert(res.data.message || "Failed to add rating!");
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="noti-container">
      <Navbar />
      <form onSubmit={handleSubmit} className="noti-form">
        <h2 className="noti-heading">Add Rating</h2>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        {/* Star rating */}
        <div style={{ margin: "10px 0", fontSize: "2rem" }}>
          {[1, 2, 3, 4, 5].map((starValue) => (
            <span
              key={starValue}
              onClick={() => handleStarClick(starValue)}
              style={{
                cursor: "pointer",
                color: starValue <= formData.rating ? "gold" : "gray",
              }}
            >
              ★
            </span>
          ))}
        </div>

        <input
          type="text"
          name="review"
          value={formData.review}
          onChange={handleChange}
          placeholder="Write your review..."
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full p-3 rounded-lg text-white ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddRating;
