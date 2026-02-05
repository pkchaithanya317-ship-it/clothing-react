import React, { useEffect, useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminNavbar from '../AdminNavbar/AdminNavbar';
import "./AddProduct.css"

const AddProduct = () => {
    const navigate = useNavigate();
     const [formData, setFormData] = useState({
    image:"",
    name: "",
    description:"",
    price:"",
    size:"",
    color:"",
    stock:"",
    date:"",
    category:"" 
    });

   
  const [image, setImage] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [fetchCat, setFetchCategory]=useState([])



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
        const handleImageChange = (e) => {
            setImage(e.target.files[0]);
        };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("size", formData.size);
      data.append("color", formData.color);
      data.append("stock", formData.stock);
      data.append("date", formData.date);
      data.append("category", formData.category);

      if (image) data.append("image", image);

      const res = await axios.post("http://127.0.0.1:8000/myapp/products_post", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status) {
        alert(res.data.message || "Added");
        // navigate("/");
        // setFormData({ name: "",phone:"", address:"",email: "",city:"",pincode:"", username:"",password:""});
        
        console.log(res.data)
        // window.location="/";
         navigate("/ViewProducts");
        setImage(null);}
    //   } else {
    //     alert(res.data.message || "failed!");
    //              navigate("/Admin_home");

    //   }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "failed. Try again!");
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
    fetchCategory();
  },[])


  

  return (
    <div>
      <AdminNavbar/>
    <div className="add-product-container">
      
      <form
        className="add-product-form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
       
      >
        <h2 className="add-product-heading">Add Product</h2>

         {/* Image Upload */}
        <input
          type="file"
          name="image"
          onChange={handleImageChange}
          className="w-full p-3 mb-4 border rounded-lg"
          accept="image/*"
          
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Name..."
          value={formData.name}
          onChange={handleChange}
          className="add-product-name"
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="add-product-description"
          required
        />
         <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="add-product-number"
          required
        />

         <select
        //  {fetchCategory.map((categories))}
            name="size"
            value={formData.size}
            onChange={handleChange}
            required
            className="add-product-size">


            <option value="">Select Size</option>
            <option value="XL">XS</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="XXL">XXL</option>
            
        </select>

        <input
          type="text"
          name="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
          className="add-product-text"
          required
        />
        <input
          type="number"
          name="stock"
          placeholder="stock"
          value={formData.stock}
          onChange={handleChange}
          className="add-product-stock"
          required
        />
        <input
          type="date"
          name="date"
          placeholder="Date"
          value={formData.date}
          onChange={handleChange}
          className="add-product-date"
          required
        />



         <select
            name="category"
            className="add-product-category"
            value={formData.category}
             onChange={handleChange}
             required
            >

              {fetchCat.map((value,index)=>(
 <option key={value.id} value={value.id}>
      {value.name}
    </option>              ))}
          
        </select>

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

export default AddProduct