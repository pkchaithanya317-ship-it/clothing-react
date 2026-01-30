
import React,{useEffect, useState} from "react";
import axios from "axios";
// import AdminNavbar from "../AdminNavbar/AdminNavbar";
import Navbar from "../Navbar/Navbar";
import "./ViewOrder.css"

const ViewOrder=()=>{
  const [orderr,setOrderr]=useState([]);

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

      formdata.append("lid",localStorage.getItem('lid'));
    //   formdata.append("pid", id);


        try{

             const res=await axios.post("http://127.0.0.1:8000/myapp/view_order/",formdata);

        console.log(res)
            setOrderr(res.data.value)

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
    <div className="view-user-order-container">

                <Navbar/>

      <h2 className="view-user-order-heading">PAYMENT HISTORY</h2>

      <table border="1" className="view-user-order-table">
        <thead className="view-user-order-head">
          <tr>
            <th>SlNo</th>
            <th>Date</th>
            {/* <th>Image</th> */}
            <th>User</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>View More..</th>
          </tr>
        </thead>

        <tbody className="view-user-order-col">
          {orderr.map((order)=>(
            <tr key={order.id}>
              <td>{order.slno}</td>
              <td>{order.date}</td>
              {/* <td>{order.image}</td> */}
              <td>{order.user}</td>
              <td>{order.total_price}</td>
              <td>{order.status}</td>
              <td> <a href={`/ViewOrderMore/${order.id}`} className="view-user-order-more">More..</a></td>
              

          </tr>
        
          )
          )}
            {/* <tr>
                <td>
                    <a href="/ViewOrderMore">More..</a>
                </td>
            
            </tr> */}

        </tbody>
      </table>
    </div>
  );
};

export default ViewOrder;
