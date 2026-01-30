import React, { useEffect, useState } from "react";
import {  useSearchParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../User/Navbar/Navbar";
import "./Search.css"



const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query"); 
  const [products, setProducts] = useState([]);

  useEffect(() => {
    //  const fetchdata=async()=>{
    //   const formdata = new FormData();
    //   formdata.append("query",query)
    //       console.log(query,"qqqqqq")


    //     try{

    //          const res=await axios.post("http://127.0.0.1:8000/myapp/search_products/",formdata);

    //     console.log(res,"KKKKKKKKKKKKKKKKKKKKKKKKKKK")
    //         setProducts(res.data.value,"nbbbbbbbbbbbbknsksksksks")

    //     }
    //     catch(e){
    //         console.log(e)
    //     }
    //     fetchdata();

    // }

 const fetchdata=async()=>{

        try{

             const res=await axios.get("http://127.0.0.1:8000/myapp/view_product/");

        console.log(res,"aaaaaaaaaaaaaaa")
            setProducts(res.data.value)

        }
        catch(e){
            console.log(e)
        }

    }

    fetchdata();



  }, [query]);

   const  searchProducts= products.filter(Products =>
  Products.name?.toLowerCase().includes(query.toLowerCase()) ||
  Products.description?.toLowerCase().includes(query.toLowerCase())||
  Products.price?.toString().includes(query)||
  Products.size?.toLowerCase().includes(query.toLowerCase())||
  Products.color?.toLowerCase().includes(query.toLowerCase())
  // Products.stock?.toString().includes(query)||
  // Products.date?.toString().includes(query)||
  // Products.category?.toLowerCase().includes(query.toLowerCase())
)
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
      <Navbar/>
      {/* <div className="search-results"> */}
        
      <h2 className="search-result">Search Results for "{query}"</h2>

      <div className="products">
        {searchProducts.length > 0 ? (
          searchProducts.map((item) => (
           <div key={item.id} className="card">
              <img
                src={`http://127.0.0.1:8000${item.image}`}
                alt={item.title}
                className="card-img"
              />
              <h4>{item.name}</h4>
              <p className="text">{item.color}</p>
{/* 
              <p>₹{item.price}</p> */}
               <div className="rating">
  ⭐ <span>{item.rating}</span>
      </div>
         <div className="price">₹{item.price}</div>
                <button className='rated-order-button'onClick={()=>{
                handleClick(item.id)
               }}>Add to Cart</button>
            </div>

            // </div>
            
          ))
        ) : (
          <p className="no-found">No products found</p>
        )}
      </div>
      </div>
    // </div>
  );
};

export default Search;
