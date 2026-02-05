import React,{useState,useEffect} from 'react'
import "./TopRatedProducts.css"
// import img1 from "../../../Assets/TopRated/top.webp"
import Navbar from '../Navbar/Navbar'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

// const ProductsData=[
//     {
//         id:1,
//         img:img1,
//         title:"Casual Wear",
//         description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quoasperiores veniam architecto.",
//     },
//     {
//         id:1,
//         img:img1,
//         title:"Casual Wear",
//         description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quoasperiores veniam architecto.",
//     },
//     {
//         id:1,
//         img:img1,
//         title:"Casual Wear",
//         description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quoasperiores veniam architecto.",
//     },
    

// ]

const TopRatedProducts = () => {
  const navigate = useNavigate();

    const [ProductsData,setProductsData]=useState([]);
  useEffect(()=>{
    const fetchdata=async()=>{
      try{
        const res=await axios.get("http://127.0.0.1:8000/myapp/view_product/");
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

      const formdata = new FormData();

      formdata.append("lid",localStorage.getItem('lid'));
      formdata.append("pid", id);

   
    const vv=await axios.post(`http://127.0.0.1:8000/myapp/add_cart_post/`,formdata)

    if(vv.data.message === "Added"){

        alert("Added")
        window.location.reload();
        
    }
   

  }

  return (
    <div>
        
        <div className='rated-container'>
            {/* header section */}
             <div className="rated-header">
          <p className="rated-subtitle">Top Rated Products for you</p>
          <h1 className="rated-title">Best Products</h1>
          <p className="rated-description">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quoasperiores veniam architecto.
          </p>
        </div>


            {/* body section */}
            <div className='rated-card'>
                {ProductsData.map((data)=>
                (
                    <div className='rated-product-card'
                    key={data.id}>
                        {/* image section*/}
                        <div  className='rated-product-img'>
                          
                            <img src={`http://127.0.0.1:8000${data.image}`} alt={data.title}
                            onClick={() => navigate(`/product/${data.id}`)}
                 style={{ cursor: "pointer" }}
                           />
                           
                        </div>
                        {/* details section */}
                        <div className='rated-product-details'>
                            <div className='stars'>
                               ⭐ <span>{data.avg_rating}</span>
                            </div>
                            <h2>{data.name}</h2>
                            <p>{data.description}</p>
                            <button className='rated-order-button'onClick={()=>{
                handleClick(data.id)
               }}>Add to Cart</button>
                        </div>

                    </div>
                ))}
            </div>

        </div>
    </div>
  )
}

export default TopRatedProducts