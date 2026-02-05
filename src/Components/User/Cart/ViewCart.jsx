

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ViewCart.css";
import Navbar from "../Navbar/Navbar";
import { useNavigate } from "react-router-dom";
import { useRazorpay } from "react-razorpay";
// import React,{useEffect, useState} from "react";
// import axios from "axios";
// // import AdminNavbar from "../AdminNavbar/AdminNavbar";

// const ViewCart=()=>{
//   const [Cartt,setCartt]=useState([]);

//   useEffect(()=>{
//     const fetchdata=async()=>{

//         try{

//              const res=await axios.get("http://127.0.0.1:8000/myapp/view_cart/");

//         console.log(res)
//             setCartt(res.data.value)

//         }
//         catch(e){
//             console.log(e)
//         }

//     }

//     fetchdata();


//   }, []);


//   const Delete=async(id)=>{

//     const vv=await axios.post(`http://127.0.0.1:8000/myapp/delete_cart/${id}`)

//     if(vv.data.status === "ok"){

//         alert("deleted success")
//     }
   

//   }
//   const Order=()=>{

//   }
//  const handleClick=()=>{
    
//  }



//   return (
//      <div className="">
//           {Cartt.map((data) => (
//             <div key={data.id} className="">
//               <img
//                 src={`http://127.0.0.1:8000${data.image}`}
//                 alt={data.title}
//                 className=""
//               />

//               <h3 className="">{data.name}</h3>
//               <p className="">{data.price}</p>

//               {/* Quantity */}
//               <div className="">{data.quantity}</div>
             


//               {/* Price */}
//               <div className="">₹{data.price}</div>
//                <button onClick={handleClick} className=''>Order</button>

//             </div>
            
//           ))}
//         </div>
      
    
//   );
// };

// export default ViewCart;



const ViewCart = () => {
  // const navigate = useNavigate();
  const [cart, setCart] = useState([]);




 const { error, isLoading, Razorpay } = useRazorpay();

  // const handlePayment = () => {
  //   const options = {
  //     key: "rzp_test_HKCAwYtLt0rwQe",
  //     amount: 50000,
  //     currency: "INR",
  //     name: "Test Company",
  //     description: "Test Transaction",
  //     order_id: "", // from backend
  //     handler: function (response) {





  //       console.log(response);
  //       alert("Payment Successful!");
  //     },
  //     prefill: {
  //       name: "hi",
  //       email: "tlikhil@gmail.com",
  //       contact: "9747360170",
  //     },
  //     theme: {
  //       color: "#F37254",
  //     },
  //   };

  //   const razorpayInstance = new Razorpay(options);
  //   razorpayInstance.open();
  // };






    const formdata = new FormData();
  formdata.append("lid",localStorage.getItem('lid'));

  const fetchData = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/myapp/view_cart/",formdata);
      setCart(res.data.value);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteCart = async (id) => {
    const res = await axios.post(
      `http://127.0.0.1:8000/myapp/delete_cart/${id}`
    );

    if (res.data.status === "ok") {
      alert("Deleted successfully");
      fetchData(); // refresh cart
    }
  };
const updateQuantity = async (id, action) => {
  const formData = new FormData();
  formData.append("action", action);

  const res = await axios.post(
    `http://127.0.0.1:8000/myapp/update_quantity/${id}/`,
    formData
  );

  if (res.data.status === "error") {
    alert(res.data.message);
    return;
  }

  fetchData();
};

   const order=async(id,price)=>{

      const formdata = new FormData();

      formdata.append("lid",localStorage.getItem('lid'));
      formdata.append("pid", id);
      formdata.append("cid", id);
      


 const options = {
      key: "rzp_test_HKCAwYtLt0rwQe",
      amount: Number(price)*100,
      currency: "INR",
      name: "Test Company",
      description: "Test Transaction",
      order_id: "", // from backend
//       handler:async function (response){

//         const senddata=async()=>{

//           const vv= await axios.post(`http://127.0.0.1:8000/myapp/add_order_post/`,formdata)
//           return true

//         }

//         if(senddata){
// console.log(response);
//         alert("Payment Successful!");
//         }



        
//       },

 handler: async function (response) {
      try {
        console.log("Payment response:", response);
        

        const vv = await axios.post("http://127.0.0.1:8000/myapp/add_order_post/",formdata);

        if (vv.data.message === "Added") {
          alert("Payment Successful!");
        }
        window.location.reload();
         } catch (error) {
        console.error("Order saving failed:", error);
        alert("Payment done, but order saving failed");
      }
    },
    


      prefill: {
        name: "hi",
        email: "tlikhil@gmail.com",
        contact: "9747360170",
      },
      theme: {
        color: "#F37254",
      },
    };

    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();

   
    // const vv=await axios.post(`http://127.0.0.1:8000/myapp/add_order_post/`,formdata)

    // if(vv.data.message === "Added"){

        // alert("Added")
        // window.location.reload();
        // navigate("/Payment");
        
  //  }
   

  }


  return (
    <div>
      <Navbar/>
    <div className="view-cart-container">
      
      
      {/* {cart.map((item) => (
        <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }} className="view-cart-img">
          {item.image && (
            <img
              src={`http://127.0.0.1:8000${item.image}`}
              alt={item.product}
              width="150"
            />
          )}
          

          <h3>{item.product}</h3>
          <p>Price: ₹{item.price}</p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => updateQuantity(item.id, "decrease")}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, "increase")}>+</button>
          </div>
          <p><b>Total: ₹{item.total}</b></p>

          <button onClick={() => deleteCart(item.id)}>Delete</button>
          <button style={{ marginLeft: "10px" }}>Order</button>
        </div>
      ))} */}
      {cart.map((item) => (
  <div key={item.id} className="cart-card">

    {/* LEFT SIDE */}
    <div className="cart-details">
      <h3>{item.product}</h3>
      <p>Price: ₹{item.price}</p>

      <div className="quantity-controls">
        <button onClick={() => updateQuantity(item.id, "decrease")}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, "increase")}>+</button>
      </div>

      <p className="total">Total: ₹{item.total}</p>

      <div className="cart-actions">
        <button className="delete-btn" onClick={() => deleteCart(item.id)}>
          Delete
        </button>

  {isLoading && <p>Loading Razorpay...</p>}
      {error && <p>Error Loading Razorpay: {error}</p>}
      <button  className="pay-btn" onClick={()=>order(item.id,item.price)} disabled={isLoading}>
        Pay Now
      </button>

        {/* <button className="order-btn" onClick={()=>order(item.id)}>Order</button> */}
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="cart-image">
      {item.image && (
        <img
          src={`http://127.0.0.1:8000${item.image}`}
          alt={item.product}
        />
      )}
    </div>

  </div>
))}

    </div>
    </div>
  );
};

export default ViewCart;
