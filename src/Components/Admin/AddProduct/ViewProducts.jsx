
import React,{useEffect, useState} from "react";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import "./ViewProduct.css"

const ViewProducts=()=>{
  const [viewProd,setContact]=useState([]);
  const [search,setSearch]=useState("")

  useEffect(()=>{
    
    const fetchdata=async()=>{

        try{

             const res=await axios.get("http://127.0.0.1:8000/myapp/view_product/");

        console.log(res,"aaaaaaaaaaaaaaa")
            setContact(res.data.value)

        }
        catch(e){
            console.log(e)
        }

    }

    fetchdata();


  }, []);


  const Delete=async(id)=>{

    const vv=await axios.post(`http://127.0.0.1:8000/myapp/delete_product/${id}`)

    if(vv.data.status === "ok"){

        alert("deleted success")
        window.location.reload();
    }
   

  }
  const Edit=(id)=>{
     window.location.href = `/EditProduct/${id}`;

  }
  const AddNew=()=>{

  }
     const searchitems = viewProd.filter(Products =>
  Products.name?.toLowerCase().includes(search.toLowerCase()) ||
  Products.description?.toLowerCase().includes(search.toLowerCase())||
  Products.price?.toString().includes(search)||
  Products.size?.toLowerCase().includes(search.toLowerCase())||
  Products.color?.toLowerCase().includes(search.toLowerCase())||
  Products.stock?.toString().includes(search)||
  Products.date?.toString().includes(search)||
  Products.category?.toLowerCase().includes(search.toLowerCase())
)



  return (
    <div>
      <AdminNavbar/>
    <div className="view-product-container">
      

      {/* <div className="search"> <input 
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      
    /></div> */}
      <h2 className="view-product-heading">PRODUCTS</h2>

       <div className="search"> <input 
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      
    /></div>

      <table border="1" className="view-product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Size</th>
            <th>Color</th>
            <th>Stock</th>
            <th>Date</th>
            <th>Category</th>
            <th>Rating</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {searchitems.length>0?(
          searchitems.map((Products)=>(
            <tr key={Products.id}>
              <td><img src={`http://127.0.0.1:8000${Products.image}`} 
              width="80"
               height="80"/></td>  
              <td>{Products.name}</td>
              <td>{Products.description}</td>
              <td>{Products.price}</td>
              <td>{Products.size}</td>
              <td>{Products.color}</td>
              <td>{Products.stock}</td>
              <td>{Products.date}</td>
              <td>{Products.category}</td>
              <td>{Products.avg_rating}</td>

              <td>
              <button onClick={() => Delete(Products.id)}>Delete</button>
              <button onClick={() => Edit(Products.id)}>Edit</button>
              

              </td>

          </tr>
        
          ))

          ) : (
              <tr>
                <td colSpan="3" style={{ textAlign: "center" }}>
                  No result found
                </td>
              </tr>
            )}
            <tr>
                <td colSpan={11}>
                    <a href="/AddProduct">Add new</a>
                </td>
            
            </tr>
            

        </tbody>
      </table>
    </div>
    </div>
  );
};

export default ViewProducts;
