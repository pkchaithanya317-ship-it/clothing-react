
import React,{useEffect, useState} from "react";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import "./ViewNotification.css"

const ViewNotification=()=>{
  const [notificationss,setContact]=useState([]);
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

             const res=await axios.get("http://127.0.0.1:8000/myapp/view_notifications/");

        console.log(res)
            setContact(res.data.value)

        }
        catch(e){
            console.log(e)
        }

    }

    fetchdata();


  }, []);


  const Delete=async(id)=>{

    const vv=await axios.post(`http://127.0.0.1:8000/myapp/delete_notification/${id}`)

    if(vv.data.status === "ok"){

        alert("deleted success")
    }
   

  }
  const Edit=()=>{

  }
  const AddNew=()=>{

  }
    
 const searchitems = notificationss.filter(noti =>
  noti.notification?.toLowerCase().includes(search.toLowerCase()) ||
  noti.date?.toString().includes(search) )


  return (
    <div>
       <AdminNavbar/>
    <div className="notification-container">
     
      
       {/* <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}    
    /></div> */}




      <h2 className="notification-heading">NOTIFICATIONS</h2>

       <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}    
    /></div>

      <table border="1" className="notification-table">
        <thead className="notification-head">
          <tr>
            <th>Notification</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>

        <tbody className="notification-col">
          {searchitems.length>0?(
          searchitems.map((noti)=>(
            <tr key={noti.id}>
              <td>{noti.notification}</td>
              <td>{noti.date}</td>
              <td>
              <button onClick={() => Delete()} className="notification-delete">Delete</button>
              <button onClick={() => Edit()} className="notification-edit">Edit</button>
              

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
                <td colSpan={3}>
                    <a href="/Notifications" className="notification-addnew">Add new</a>
                </td>
            
            </tr>

        </tbody>
      </table>
    </div>
    </div>
  );
};

export default ViewNotification;
