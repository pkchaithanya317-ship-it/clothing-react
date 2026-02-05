// import React ,{useState} from 'react'
// import axios from "axios";
// import "./Login.css"
// import { useNavigate } from "react-router-dom";
// import login from "../../../Assets/login_banner.jpg";
// import Navbar from '../../User/Navbar/Navbar';


// const Login = () => {
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//       username:"",
//       password:""
      
     
//       });
//       const [loading, setLoading] = useState(false);
      
//         const handleChange = (e) => {
//           setFormData({ ...formData, [e.target.name]: e.target.value });}

//           const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const data = new FormData();
    
//       data.append("username", formData.username);
//       data.append("password", formData.password);
//        const res = await axios.post("http://127.0.0.1:8000/myapp/login_get", data, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       console.log(res.data)

//       if (res.data.status) {
//         alert(res.data.status || "Successfully Logined");

//         localStorage.setItem("lid",res.data.lid)
//         setFormData({ username:"",password:""});
//         // window.location="/Admin_home"

        
//         if(res.data.type === "admin") {
//           navigate("/Admin_home");
//         } else if (res.data.type === "user") {
//           navigate("/");
//         }
//       } else {
//         alert("Invalid username or password!");
//       }



//         // setImage(null);
//       // } else {
//       //   alert(res.data.status || "failed!");
//       // }
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.status || "failed. Try again!");
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     <div>
//       <Navbar/>
   


//     <div className="login-container">
      
//   <div className="login-wrapper">

//     {/* leftimage */}
//     <div className="login-image">
//       <img
//         src={login}
//         alt="Product"
//       />
//     </div>

//     {/* right */}
//     <form className="login-ad" onSubmit={handleSubmit}>
//       <h1 className='lach-clothing'>LACH Clothing</h1>
//       <h2 className="login-login">Login</h2>

//       <div className="login-input">
//         <input
//           type="username"
//           name="username"
//           placeholder="Username"
//           value={formData.username}
//           onChange={handleChange}
//           required
//         />
        

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       <div className="login-forgot">
//         <a href="/forgot-password">Forgot password?</a>
//       </div>

//       <div className="login-btn">
//         <button type="submit" disabled={loading}>
//           {loading ? "Adding..." : "Login"}
//         </button>
//       </div>

//       <div className="login-register">
//         Don’t have an account? <a href="/Registration">Sign up</a>
//       </div>
//     </form>

//   </div>
// </div>
// </div>

//   )
// }

// export default Login
import React, { useState } from 'react';
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import login from "../../../Assets/login_banner.jpg";
import Navbar from '../../User/Navbar/Navbar';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("username", formData.username);
      data.append("password", formData.password);

      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/login_get",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.status) {
        alert("Successfully Logged In");

        // IMPORTANT
        localStorage.setItem("lid", res.data.lid);

        setFormData({ username: "", password: "" });

        if (res.data.type === "admin") {
          localStorage.setItem("type", "admin");

          navigate("/Admin_home");
        } else {
          localStorage.setItem("type", "user");
          navigate("/");
        }
      } else {
        alert("Invalid username or password!");
      }

    } catch (err) {
      console.error(err);
      alert("Login failed. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="login-container">
        <div className="login-wrapper">

          {/* left image */}
          <div className="login-image">
            <img src={login} alt="login" />
          </div>

          {/* right form */}
          <form className="login-ad" onSubmit={handleSubmit}>
            <h1 className='lach-clothing'>LACH Clothing</h1>
            <h2 className="login-login">Login</h2>

            <div className="login-input">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-forgot">
              <a href="/forgot-password">Forgot password?</a>
            </div>

            <div className="login-btn">
              <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>

            <div className="login-register">
              Don’t have an account? <a href="/Registration">Sign up</a>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;
