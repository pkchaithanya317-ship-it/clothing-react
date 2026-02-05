import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import "./EditCategory.css"

const EditCategory = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [categoryData, setCategoryData] = useState({
    name: "",
    category: "",
  });

  const [fetchCat, setFetchCategory] = useState([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await axios.get(
          `http://127.0.0.1:8000/myapp/edit_category_get/${id}`
        );
        const data = res.data.value;
        setCategoryData({
          name: data.name,
          category: data.category,
        });
      } catch (e) {
        console.error("Error fetching category:", e);
      }
    };

    fetchCategory();
  }, [id]);


  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategoryData({ ...categoryData, [name]: value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      for (let key in categoryData) {
        if (categoryData[key] !== null) {
          formData.append(key, categoryData[key]);
        }
      }

      const res = await axios.post(
        `http://127.0.0.1:8000/myapp/edit_category/${id}`,
        formData
      );

      if (res.data.status === true) {
        alert("Category updated successfully!");
        navigate("/ViewCategory");

      }
    } catch (e) {
      console.error("Error updating category:", e);
      alert("Failed to update category.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{
    const fetchCategory=async()=>{
      try{
        const data=await axios.get("http://127.0.0.1:8000/myapp/view_category/")
        // console.log(data.value,"ggggggggg")
        setFetchCategory(data.data.value)
      }
      catch(e){
        console.log(e,"bbbbbbbbbb")
      }

    }
    fetchCategory();},[])


  return (
    <div>
      <AdminNavbar />
    <div className="edit-category-container">
      

      <form className="edit-category-form" onSubmit={handleSubmit}>
        <h2 className="edit-category-heading">Update Category</h2>

        <div>
          {/* <label>Name:</label> */}
          <input
            type="text"
            name="name"
            className="edit-category-name"
            placeholder="Category Name..."
            value={categoryData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          {/* <label>Category Type:</label> */}
         <select
            name="category"
            value={categoryData.category}
            onChange={handleChange}
            className="edit-category-category">
            <option value="">Select Category</option>
            <option value="Kid's_wear">Kid's Wear</option>
            <option value="Women's_wear">Women's Wear</option>
            <option value="Men's_wear">Men's Wear</option>
        </select>

        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white p-3 rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Updating..." : "Update Category"}
        </button>
      </form>
    </div>
    </div>
  );
};

export default EditCategory;
