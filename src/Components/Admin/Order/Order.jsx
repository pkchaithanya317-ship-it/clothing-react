
import React,{useEffect, useState} from "react";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import "./Order.css"

const Order=()=>{
  const [contacts,setContact]=useState([]);
  const [search,setSearch]=useState("")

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

        try{

             const res=await axios.get("http://127.0.0.1:8000/myapp/admin_view_order/");

        console.log(res)
            setContact(res.data.value)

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
   

 const searchitems = contacts.filter(order =>
  order.slno?.toString().includes(search)||
  order.date?.toString().includes(search)||
  order.user?.toLowerCase().includes(search.toLowerCase())||
  order.total_price?.toString().includes(search)||
  order.status?.toLowerCase().includes(search.toLowerCase())

)

    



  return (
    <div>
       <AdminNavbar/>
    <div className="view-order-container">

               
                
    {/* <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}    
    /></div> */}
        

      <h2 className="view-order-heading">PAYMENT HISTORY</h2>

        <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}    
    /></div>

      <table border="1" className="view-order-table">
        <thead className="view-order-head">
          <tr>
            <th>SlNo</th>
            <th>Date</th>
            <th>User</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>View More..</th>
            
          </tr>
        </thead>

        <tbody className="view-order-col">
          {searchitems.length>0?(
          searchitems.map((order)=>(
            <tr key={order.id}>
              <td>{order.slno}</td>
              <td>{order.date}</td>
              <td>{order.user}</td>
              <td>{order.total_price}</td>
              <td>{order.status}</td>
              <td>
                    <a href={`/OrderMore/${order.id}`} className="view-order-more">More..</a>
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

          
            {/* <tr>
                <td>
                    <a href="/OrderMore">More..</a>
                </td>
            
            </tr> */}

        </tbody>
      </table>
    </div>
    </div>
  );
};

export default Order;
