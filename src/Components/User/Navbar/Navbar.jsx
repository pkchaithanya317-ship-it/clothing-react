// import React from 'react'
// import Logo from "../../../Assets/logoimg.jpg";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom"

// import "./Navbar.css";

// const Navbar = () => {
//    const navigate = useNavigate();
//   return (
//     <div>
//         {/* upper Navbar */}
//         <div className='navbar'>
//             <div className='navbar-container'>

//                  <div className='logo'>     
//                     <img src={Logo} alt="logo"
//                      />
//                     <span>LACH Clothing</span>    
//                 </div> 
                


//                 {/* search bar  */}
//                 <div className='nav-right'>
//                     <input type='text' placeholder='search'  />
//                   </div>
//                   <button className='login' onClick={() => navigate("/login")}>Login</button>
//                   {/* button */}
                  
//                     <button className='cart-btn' onClick={() => navigate("/ViewCart")}>🛒</button>

//                   </div>
                
            
//         </div>
//         {/* lower Navbar */}
//         <div className='menu'>
//                   <h3><a href='/'>Home</a></h3>
//                   <h3><a href='/TopRatedProducts'>Top Rated</a></h3>
//                   <h3><a href='/KidsWear'>Kid's Wear</a></h3>
//                   <h3><a href='/MensWear'>Men's Wear</a></h3>
//                   <h3><a href='/WomensWear'>Women's Wear</a></h3>
//                   <h3><a href='#'>Trending Items</a></h3>
//                   <h3><a href='/ViewOrder'>Orders</a></h3>
//                 </div>



//     </div>
//   )
// }

// export default Navbar
import React, { useEffect, useState } from 'react';
import Logo from "../../../Assets/logoimg.jpg";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ( ) => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
        const [search, setSearch] = useState("");


   const handleSearch = (e) => {

    e.preventDefault();
    if (search.trim()) {
      // Pass the value via the URL query string
      navigate(`/search_products?query=${search}`);
    }
  };

  console.log(search,"search")

  // Check login status on page load
  useEffect(() => {
    const user = localStorage.getItem("type");
    console.log(user,"userrr");
    
    if (user==="user") {
      setIsLoggedIn(true);
    }
    else{
      
    }

  }, []);

  const handleLogout = () => {
    localStorage.removeItem("type");
    localStorage.removeItem("lid");
    setIsLoggedIn(false);
    navigate("/login");
  };

  // const handleSearch = (e) => {
  //   e.preventDefault();
  //   if (search.trim()) {
  //     navigate(`/search_products${search}`);
  //     setSearch("");
  //   }
  // };

  return (
    <div>
      {/* upper Navbar */}
      <div className='navbar'>
        <div className='navbar-container'>

          <div className='logo'>     
            <img src={Logo} alt="logo" />
            <span>LACH Clothing</span>    
          </div> 

           <form className='nav-right' onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button type="submit" style={{ display: 'none' }}>Search</button>
    </form>

         

          {/* Login / Logout */}
          {isLoggedIn ? (
            <button className='login' onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button className='login' onClick={() => navigate("/login")}>
              Login
            </button>
          )}

          {/* cart */}
          <button
            className='cart-btn'
            onClick={() => navigate("/ViewCart")}
          >
            🛒
          </button>

        </div>
      </div>

      {/* lower Navbar */}
      <div className='menu'>
        <h3><a href='/'>Home</a></h3>
        {/* <h3><a href='/TopRatedProducts'>Top Rated</a></h3> */}
        <h3><a href='/KidsWear'>Kid's Wear</a></h3>
        <h3><a href='/MensWear'>Men's Wear</a></h3>
        <h3><a href='/WomensWear'>Women's Wear</a></h3>
        {/* <h3><a href='#'>Trending Items</a></h3> */}
        <h3><a href='/ViewOrder'>Orders</a></h3>
      </div>
    </div>
  );
};

export default Navbar;
