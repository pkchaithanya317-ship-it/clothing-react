import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ProductDetails.css"
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";


const ProductDetails = () => {
    const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(
        `http://127.0.0.1:8000/myapp/view_product/`
      );
      const found = res.data.value.find(
        (item) => item.id === parseInt(id)
      );
      setProduct(found);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <h2>Loading...</h2>;


  const handleClick = async (pid) => {
  const lid = localStorage.getItem("lid");

  if (!lid) {
    alert("Please login to add product to cart"); 
    // navigate("/login");
    return;
    

  }
  

  try {
    const formdata = new FormData();
    formdata.append("lid", lid);
    formdata.append("pid", pid);

    const res = await axios.post(
      "http://127.0.0.1:8000/myapp/add_cart_post/",
      formdata
    );

    if (res.data.message === "Added") {
      alert("Added to cart");
    } else {
      alert(res.data.message);
    }
  } catch (err) {
    console.error(err);
    alert("please login");
  }
};


  return (
    <div>
        <Navbar/>
    <div className="product-details">
        
  <img
    src={`http://127.0.0.1:8000${product.image}`}
    alt={product.name}
  />

  <div className="product-details-content">
    <h1>{product.name}</h1>
    <p>{product.description}</p>
    <p>Color: {product.color}</p>
    <p>Rating: ⭐ {product.rating}</p>
    <h2>₹{product.price}</h2>

    <button onClick={()=>{
                handleClick(product.id)
               }}>Add to Cart</button>
  </div>
</div>
</div>
  )
};

export default ProductDetails;
