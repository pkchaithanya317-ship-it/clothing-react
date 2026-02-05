import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import "./EditProduct.css";

const EditProduct = () => {
  const { id } = useParams(); // Get product ID from URL
  const navigate = useNavigate();
  const [fetchCat, setFetchCategory]=useState([])

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    size: "",
    color: "",
    stock: "",
    date: "",
    category: "",
    image: null, 
  });

  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/myapp/edit_get/${id}`);
        const data = res.data.value;
        setProduct({
          name: data.name,
          description: data.description,
          price: data.price,
          size: data.size,
          color: data.color,
          stock: data.stock,
          date: data.date,
          category: data.category,
          image: null,
        });
        setPreviewImage(`http://127.0.0.1:8000${data.image}`);
      } catch (e) {
        console.error("Error fetching product:", e);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setProduct({ ...product, image: files[0] });
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      for (let key in product) {
        if (product[key] !== null) {
          formData.append(key, product[key]);
        }
      }

      const res = await axios.post(`http://127.0.0.1:8000/myapp/edit_product/${id}`,formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.status === true) {
        alert("Product updated successfully!");
        navigate("/ViewProducts");
      }
    } catch (e) {
      console.error("Error updating product:", e);
      alert("Failed to update product.");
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
      <AdminNavbar />
    <div className="edit-product-container">
      
      <h2 className="edit-product-heading">Edit Product</h2>
      <form className="edit-product-form" onSubmit={handleSubmit}>
        <div>
          {/* <label>Name:</label> */}
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className="edit-product-name"
            required
          />
        </div>

        <div>
          {/* <label>Description:</label> */}
          <textarea
            name="description"
            className="edit-product-description"
            value={product.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          {/* <label>Price:</label> */}
          <input
            type="number"
            name="price"
            className="edit-product-number"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>

         <select
        //  {fetchCategory.map((categories))}
            name="size"
            value={product.size}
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

        <div>
          {/* <label>Color:</label> */}
          <input
            type="text"
            name="color"
            className="edit-product-color"
            value={product.color}
            onChange={handleChange}
          />
        </div>

        <div>
          {/* <label>Stock:</label> */}
          <input
            type="number"
            name="stock"
            className="edit-product-stock"
            value={product.stock}
            onChange={handleChange}
          />
        </div>

        <select
            name="category"
            className="edit-product-category"
            value={product.category}
             onChange={handleChange}
             required
            >

              {fetchCat.map((value,index)=>(
 <option key={value.id} value={value.id}>
      {value.name}
    </option>              ))}
          
        </select>


        <div>
          {/* <label>Image:</label> */}
          <input type="file" name="image" onChange={handleChange} />
          {previewImage && (
            <img src={previewImage} alt="Preview" width="100" height="100" />
          )}
        </div>

        <button type="submit">Update Product</button>
      </form>
    </div>
    </div>
  );
};

export default EditProduct;
