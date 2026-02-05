// import React from 'react'
import Logo from "../../../Assets/logoimg.jpg";
import "./AdminNavbar.css";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from 'react';
// const AdminNavbar = () => {
//    const navigate = useNavigate();
//    const [isLoggedIn, setIsLoggedIn] = useState(false);
//   useEffect(() => {
//       const user = localStorage.getItem("user");
      
//       if (user) {
//         setIsLoggedIn(true);
//       }
//     }, []);
  
//     const handleLogout = () => {
//       localStorage.removeItem("user");
//       localStorage.removeItem("lid");
//       setIsLoggedIn(false);
//       navigate("/login");
//     };

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const user = localStorage.getItem("type");
    if (user==="admin") {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
      navigate("/login"); // redirect if not logged in
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("type");
    localStorage.removeItem("lid");
    setIsLoggedIn(false);
    navigate("/login");
  };
  return (
    <div>
            {/* upper Navbar */}
            <div className='ad-navbar'>
                <div className='ad-navbar-container'>
    
                     <div className='ad-logo'>     
                        <img src={Logo} alt="logo"
                         />
                        <span>LACH Clothing</span>    
                    </div> 
                    
    
    
                    {/* search bar  */}
                    {/* <div className='ad-nav-right'>
                        <input type='text' placeholder='search'  />
                      </div> */}
                      {/* button */}
                      
                          {isLoggedIn ? (
            <button className='login' onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button className='login' onClick={() => navigate("/login")}>
              Login
            </button>
          )}
    
                      </div>
                    
                
            </div>
            {/* lower Navbar */}
            <div className='ad-menu'>
                      <h3><a href='/Admin_home'>Home</a></h3>
                      <h3><a href='/ViewCategory'>Category</a></h3>
                      <h3><a href='/ViewProducts'>Products</a></h3>
                      {/* <h3><a href='#'>Discounts & Offers</a></h3> */}
                      <h3><a href='/ViewNotification'>Notifications</a></h3>
                      <h3><a href='/Order'>Orders</a></h3>
                      <h3><a href='/ViewRegisteredUser'>Registered Users</a></h3>
                      
                      
                    </div>
        </div>
  )
}

export default AdminNavbar