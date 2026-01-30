// import React, { useState } from 'react';
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import AdminNavbar from "../AdminNavbar/AdminNavbar";
// import "./AddCategory.css"

// const AddOrder = () => {
//     const navigate = useNavigate();
//      const [formData, setFormData] = useState({
//     USER: "",
//     total_price:""
    
   
   
//     });
   

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//     const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const data = new FormData();
//       data.append("name", formData.name);
//       data.append("category", formData.category);
      
      
     
//       // if (image) data.append("image", image);

//       const res = await axios.post("http://127.0.0.1:8000/myapp/category_post", data, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (res.data.status) {
//         alert(res.data.message || "Added");
//         // navigate("/");
//         // setFormData({ name: "",phone:"", address:"",email: "",city:"",pincode:"", username:"",password:""});
        
//         console.log(res.data)
//         // window.location="/";
//          navigate("/ViewCategory");
//         // setImage(null);
//       } 
//       else {
//         alert(res.data.message || "failed!");
//                  navigate("/AddCategory");

//       }
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "failed. Try again!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
     
//     <div className="add-category-container">
//       <AdminNavbar/>
//       <form
//         className="add-category-form"
//         onSubmit={handleSubmit}
       
//       >
//         <h2 className="add-category-heading">Add Category</h2>

//         <input
//           type="text"
//           name="name"
//           placeholder="Name..."
//           value={formData.name}
//           onChange={handleChange}
//           className="add-category-name"
//           required
//         />


//         {/* <input
//           type="text"
//           name="category"
//           placeholder="Category"
//           value={formData.category}
//           onChange={handleChange}
//           className=""
//         /> */}
//          <select
//             name="category"
//             value={formData.category}
//             onChange={handleChange}
//             className="add-category-category">
//             <option value="">Select Category</option>
//             <option value="Kid's_wear">Kid's Wear</option>
//             <option value="Women's_wear">Women's Wear</option>
//             <option value="Men's_wear">Men's Wear</option>
//         </select>

//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full text-white p-3 rounded-lg transition ${
//             loading
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {loading ? "Adding..." : "Add"}
//         </button>
//       </form>
//     </div>
//   )
// }

// export default AddOrder