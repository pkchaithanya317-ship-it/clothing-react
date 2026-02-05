import React, { useEffect, useState } from "react";
// import "./Products.css";
// import img1 from "../../../Assets/banner3.avif";

import Navbar from "../Navbar/Navbar";
// import { FaStar } from "react-icons/fa";
import "./KidsWear.css"
import axios from "axios";
import { useNavigate } from "react-router-dom";

// const ProductsData = [
//   {
//     id: 1,
//     img: img1,
//     title: "Kid's wear",
//     rating: 5.0,
//     price: 500,
//     color: "White",
//   },
//   {
//     id: 1,
//     img: img1,
//     title: "Kid's wear",
//     rating: 5.0,
//     price: 500,
//     color: "White",
//   },

// ];

const KidsWear = () => {
  const navigate = useNavigate();
  const lid=localStorage.getItem("lid");
  const [ProductsData,setProductsData]=useState([]);
  const type=localStorage.getItem("type")
  // const [ProductsData,setProductsData]=useState([]);
  useEffect(()=>{
    const fetchdata=async()=>{
      try{
        const res=await axios.get("http://127.0.0.1:8000/myapp/view_all_products_user/kids's_wear",);
        console.log(res,"bbbbbb")
        setProductsData(res.data.value)
      }
      catch(e){
        console.log(e)
      }
    }
    fetchdata();


  },[])

   const handleClick=async(id)=>{
      if (!lid) {
      alert("please login")
      navigate("/login")
    }
    else if (type=="admin" ) {
      alert("please login")
      navigate("/login")
    }
    else{

      const formdata = new FormData();

      formdata.append("lid",localStorage.getItem('lid'));
      formdata.append("pid", id);

   
    const vv=await axios.post(`http://127.0.0.1:8000/myapp/add_cart_post/`,formdata)

    if(vv.data.message === "Added"){

        alert("Added")
        window.location.reload();
        
    }
     else if (vv.data.message === "Already Added") {
        alert("Product already added to cart");
      } 
       else if (vv.data.message === "Out of stock") {
        alert("Out of stock");
      } 
     else{
      alert("please login")
    }
   
  }
  }


  return (
    <div>
      <Navbar/>
      
    <div className="kids-section">
      <div className="kids-container">
        {/* Header */}
        <div className="kids-header">
          <p className="kids-subtitle"> Products for you</p>
          <h1 className="kids-title">Kid's Wear</h1>
          <p className="kids-description">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
            asperiores veniam architecto.
          </p>
        </div>

        {/* Products */}
        <div className="kids-body-section">
          {ProductsData.map((data) => (
            <div key={data.id} className="kids-card">
              <img
                src={`http://127.0.0.1:8000${data.image}`}
                alt={data.title}
                className="kids-card-img"
                 onClick={() => navigate(`/product/${data.id}`)}
                 style={{ cursor: "pointer" }}
              />

              <h3 className="kids-font-semibold">{data.name}</h3>
              <p className="kids-text">{data.color}</p>

              {/* Rating */}
              <div className="kids-rating">
  ⭐ <span>{data.avg_rating}</span>
</div>


              {/* Price */}
              <div className="kids-price">₹{data.price}</div>
               <button className='rated-order-button'onClick={()=>{
                handleClick(data.id)
               }}>Add to Cart</button>

            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default KidsWear;