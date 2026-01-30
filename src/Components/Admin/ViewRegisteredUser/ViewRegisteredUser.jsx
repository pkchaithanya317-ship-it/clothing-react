
import React,{useEffect, useState} from "react";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import { useNavigate } from "react-router-dom";
import "./ViewRegisteredUser.css"

const ViewRegisteredUser=()=>{
  const navigate = useNavigate();
  const [users,setUsers]=useState([]);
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

             const res=await axios.get("http://127.0.0.1:8000/myapp/view_registered_user/");

        console.log(res)
            setUsers(res.data.value)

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
//         window.location.reload();
        
//     }
   

//   }
//   const Edit=()=>{

//   }
//   const AddNew=()=>{

//   }
  const searchitems = users.filter(Viewuser =>
  // Viewuser.slno?.toString().includes(search)||
  Viewuser.phone?.toString().includes(search)||
  Viewuser.name?.toLowerCase().includes(search.toLowerCase())||
  Viewuser.pincode?.toString().includes(search)||
  Viewuser.address?.toLowerCase().includes(search.toLowerCase())||
  Viewuser.email?.toLowerCase().includes(search.toLowerCase())||
  Viewuser.city?.toLowerCase().includes(search.toLowerCase())

)



  return (
    <div>

                <AdminNavbar/>

    {/* <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}    
    /></div> */}

      <h2 className="user-heading">USERS</h2>

       <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}    
    /></div>

      <table border="1" className="user-table">
        <thead className="user-head">
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Email</th>
            <th>City</th>
            <th>Pincode</th>
            {/* <th>Login</th> */}
            
          </tr>
        </thead>

        <tbody className="user-col">
          {searchitems.length>0?(
          searchitems.map((Viewuser)=>(
            <tr key={Viewuser.id}>
              <td>{Viewuser.name}</td>
              <td>{Viewuser.phone}</td>
              <td>{Viewuser.address}</td>
              <td>{Viewuser.email}</td>
              <td>{Viewuser.city}</td>
              <td>{Viewuser.pincode}</td>
              {/* <td>{Viewuser.login}</td> */}
              

          </tr>
        
          ))

           ) : (
          <tr>
            <td colSpan="3" style={{ textAlign: "center" }}>
              No result found
            </td>
          </tr>
        )}
          
           

        </tbody>
      </table>
    </div>
  );
};

export default ViewRegisteredUser;
