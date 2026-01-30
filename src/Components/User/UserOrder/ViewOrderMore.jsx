
import React,{useEffect, useState} from "react";
import axios from "axios";
// import { useParams } from "react-router-dom";
import "./ViewOrderMore.css"

// import AdminNavbar from "../AdminNavbar/AdminNavbar";
import Navbar from "../Navbar/Navbar";
import { useParams } from "react-router-dom";

const ViewOrderMore=()=>{
  const [ordermore,setOrdermore]=useState([]);
  const {orderid}=useParams();

  useEffect(()=>{
    // axios
    //   .get("http://127.0.0.1:8000/myapp/view_contact/").then((res)=>{
        
    //     console.log(res)
    //     setContact(res.data.value);
    //   })
    //   .catch((err) => {
    //     console.error(err);
    //   });

    const fetchdata=async()=>{
      
          const formdata = new FormData();
          formdata.append("orderid",orderid)
          console.log(orderid)

      // formdata.append("lid",localStorage.getItem('lid'));
    //   formdata.append("pid", id);


        try{

             const res=await axios.post("http://127.0.0.1:8000/myapp/view_order_more/",formdata);

        console.log(res)
            setOrdermore(res.data.value)

        }
        catch(e){
            console.log(e)
        }

    }

    fetchdata();


  }, [orderid]);


//   const Delete=async(id)=>{

//     const vv=await axios.post(`http://127.0.0.1:8000/myapp/delete_category/${id}`)

//     if(vv.data.status === "ok"){

//         alert("deleted success")
//     }
   

 
    



  return (
    <div className="view-user-ordermore-container">

                <Navbar/>

      <h2 className="view-user-ordermore-heading">ORDER</h2>

      <table border="1" className="view-user-ordermore-table">
        <thead>
          <tr>
            <th>SlNo</th>
            <th>Date</th>
            <th>Product</th>
            <th>Name</th>
            <th>Size</th>
            <th>Order</th>
            <th>Quantity</th>
            <th>Price</th>
            
            {/* <th></th> */}
          </tr>
        </thead>

        <tbody className="view-user-ordermore-col">
          {ordermore.map((ordermoree)=>(
            <tr key={ordermoree.id}>
              <td>{ordermoree.slno}</td>
              <td>{ordermoree.date}</td>
               <td><img src={`http://127.0.0.1:8000${ordermoree.image}`} 
              width="100"
               height="150"/></td> 
              <td>{ordermoree.product}</td>
              <td>{ordermoree.size}</td>
              <td>{ordermoree.order}</td>
              <td>{ordermoree.quantity}</td>
              <td>{ordermoree.price}</td>
              

          </tr>

          
        
          )
          )}
           {/* <tr>
                <td colSpan={10}>
                    <a href="/Payment">Create Payment</a>
                </td>
            
            </tr> */}

        </tbody>
      </table>
    </div>
  );
};

export default ViewOrderMore;
