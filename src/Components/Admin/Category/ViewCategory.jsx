
import React,{useEffect, useState} from "react";
import axios from "axios";
import AdminNavbar from "../AdminNavbar/AdminNavbar";
import { useNavigate } from "react-router-dom";
import "./ViewCategory.css"

const ViewCategory=()=>{
  const navigate = useNavigate();
  const [categories,setContact]=useState([]);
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

             const res=await axios.get("http://127.0.0.1:8000/myapp/view_category/");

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

    const vv=await axios.post(`http://127.0.0.1:8000/myapp/delete_category/${id}`)

    if(vv.data.status === "ok"){

        alert("deleted success")
        window.location.reload();
        
    }
   

  }
  const Edit=(id)=>{
     window.location.href = `/EditCategory/${id}`;

  }
  const AddNew=()=>{

  }
    
   const searchitems = categories.filter(categoryy =>
  categoryy.name?.toLowerCase().includes(search.toLowerCase()) ||
  categoryy.category?.toString().includes(search) )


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

      <h2 className="category-heading">CATEGORY</h2>
      
       <div className='search'>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      
    /></div>

      <table border="1" className="category-table">
        <thead className="category-head">
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th></th>
          </tr>
        </thead>

        <tbody className="category-col">
  {searchitems.length > 0 ? (
    searchitems.map((categoryy) => (
      <tr key={categoryy.id}>
        <td>{categoryy.name}</td>
        <td>{categoryy.category}</td>
        <td>
          <button
            onClick={() => Delete(categoryy.id)}
            className="category-delete"
          >
            Delete
          </button>
          <button
            onClick={() => Edit(categoryy.id)}
            className="category-edit"
          >
            Edit
          </button>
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
      <a href="/AddCategory" className="category-add-new">
        Add new
      </a>
    </td>
  </tr>
</tbody>

      </table>
    </div>
  );
};

export default ViewCategory;
