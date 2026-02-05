
import React,{useEffect, useState} from "react";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import { useParams } from "react-router-dom";
import "./OrderMore.css"

const OrderMore=()=>{
  const [ordermoree,setordermoree]=useState([]);
  const {ordermoreid}=useParams();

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
      formdata.append("ordermoreid",ordermoreid)
          console.log(ordermoreid)


        try{

             const res=await axios.post("http://127.0.0.1:8000/myapp/admin_view_order_more/",formdata);

        console.log(res)
            setordermoree(res.data.value)

        }
        catch(e){
            console.log(e)
        }

    }

    fetchdata();


  }, []);


//   const Delete=async(id)=>{

//     const vv=await axios.post(`http://127.0.0.1:8000/myapp/delete_category/${id}`)

//     if(vv.data.status === "ok"){

//         alert("deleted success")
//     }
   

 
    



  return (
    <div>
       <AdminNavbar/>
    <div className="view-ordermore-container">

               

      <h2 className="view-ordermore-heading">ORDER</h2>

      <table border="1" className="view-ordermore-table">
        <thead className="view-ordermore-head">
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

        <tbody className="view-ordermore-col">
          {ordermoree.map((ordermore)=>(
            <tr key={ordermore.id}>
              <td>{ordermore.slno}</td>
              <td>{ordermore.date}</td>
              <td><img src={`http://127.0.0.1:8000${ordermore.image}`} 
              width="100"
               height="150"/></td> 
              <td>{ordermore.product}</td>
              <td>{ordermore.size}</td>
              <td>{ordermore.order}</td>
              <td>{ordermore.quantity}</td>
              <td>{ordermore.price}</td>
              
              

          </tr>
        
          )
          )}
            

        </tbody>
      </table>
    </div>
    </div>
  );
};

export default OrderMore;
