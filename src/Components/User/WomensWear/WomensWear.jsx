// import React from 'react'
// import "./Products.css"
// import img1 from "../../Assets/Women/banner2.webp";
// import img2 from "../../Assets/Women/banner2.webp";
// import img3 from "../../Assets/Women/banner2.webp";
// import img4 from "../../Assets/Women/banner2.webp";
// // import {FaStar} FROM "react-icons/fa6";
import React ,{useState,useEffect}from "react";
// import "./Products.css";
import axios from "axios";
import "./WomensWear.css"
import Navbar from "../Navbar/Navbar";
import { useNavigate } from "react-router-dom";


// const ProductsData=[
//   {
//     id:1,
//     img:img1,
//     title:"Women's Ethnic",
//     rating:5.0,
//     color:"white",
//     aosDelay:"0",
//   },
//   {
//     id:2,
//     img:img2,
//     title:"Women's western",
//     rating:4.5,
//     color:"black",
//     aosDelay:"0",
//   },
//   {
//     id:3,
//     img:img3,
//     title:"Women's western",
//     rating:4.5,
//     color:"brown",
//     aosDelay:"0",
//   },
//   {
//     id:4,
//     img:img4,
//     title:"Women's western",
//     rating:4.5,
//     color:"pink",
//     aosDelay:"0",
//   },
  
// ];

// const Products = () => {
//   return (
//     <div className='product-section'> 
//         <div className='container'>
//           {/* header section */}
//             <div className='header'>
//               <p className='subtitle'>Top Selling for you</p>
//               <h1 className='title'>Products</h1>
//               <p className='description'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
//                  Quo asperiores veniam architecto, perspiciatis placeat corrupti 
//                  tenetur ex esse dolorum </p>
//             </div>
//             {/* body section */}
//             <div className='body-section'>
//               {/* card section */}
//               {ProductsData.map((data)=>(
//                 <div key={data.id} className='card'>
//                   <img src={data.img} alt=""
//                   className='card-img'/>
//                   <div>
//                     <img src={data.img} alt='' className='img-card'/>
//                     <div><h3 className='font-semibold'>{data.title}</h3>
//                     <p className='text'>{data.color}</p></div>
//                     {/* <div>
//                       <FaStar className="rating"/>
//                       <span>{data.rating}</span>
//                     </div> */}
                   
//                   </div>
//                   </div>
//               ))}

//             </div>
//         </div>
//     </div>
//   )
// }

// export default Products


// import img1 from "../../../Assets/Women/banner2.webp";
// import img2 from "../../../Assets/Women/banner2.webp";
// import img3 from "../../../Assets/Women/banner2.webp";
// import img4 from "../../../Assets/Women/banner2.webp";
// import Navbar from "../Navbar/Navbar";
// import { FaStar } from "react-icons/fa";

// const ProductsData = [
//   {
//     id: 1,
//     img: img1,
//     title: "Women's Ethnic",
//     rating: 5.0,
//     price: 2499,
//     color: "White",
//   },
//   {
//     id: 2,
//     img: img2,
//     title: "Women's Western",
//     rating: 4.5,
//     price: 1999,
//     color: "Black",
//   },
//   {
//     id: 3,
//     img: img3,
//     title: "Women's Western",
//     rating: 4.5,
//     price: 2199,
//     color: "Brown",
//   },
//   {
//     id: 4,
//     img: img4,
//     title: "Women's Western",
//     rating: 4.0,
//     price: 1899,
//     color: "Pink",
//   },
// ];


const WomensWear = () => {
   const [ProductsData,setProductsData]=useState([]);
    const navigate = useNavigate();
    const lid=localStorage.getItem("lid");
    const type=localStorage.getItem("type")
  useEffect(()=>{
    const fetchdata=async()=>{
      try{
        const res=await axios.get("http://127.0.0.1:8000/myapp/view_all_products_user/Women's_wear");
        console.log(res,"bbbbbb")
        setProductsData(res.data.value)
      }
      catch(e){
//         if (!lid) {
//   console.error("No login id found");
//   return;
// }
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
      
    <div className="womens-product-section">
      <div className="womens-container">
        {/* Header */}
        <div className="womens-header">
          <p className="womens-subtitle">Top Selling Products for you</p>
          <h1 className="womens-title">Women's Wear</h1>
          <p className="womens-description">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
            asperiores veniam architecto.
          </p>
        </div>

        {/* Products */}
        <div className="womens-body-section">
          {ProductsData.map((data) => (
            <div key={data.id} className="womens-card">
              <img
                src={`http://127.0.0.1:8000${data.image}`}
                alt={data.title}
                className="womens-card-img"
                 onClick={() => navigate(`/product/${data.id}`)}
                 style={{ cursor: "pointer" }}
              />

              <h3 className="womens-font-semibold">{data.name}</h3>
              <p className="womens-text">{data.color}</p>

              {/* Rating */}
              <div className="womens-rating">
  ⭐ <span>{data.avg_rating}</span>
</div>


              {/* Price */}
              <div className="womens-price">₹{data.price}</div>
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

export default WomensWear;
