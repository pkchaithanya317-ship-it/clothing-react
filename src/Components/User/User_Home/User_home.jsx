import React from 'react'
// import Navbar from '../Navbar/Navbar'
import Products from '../Products/Products'
import TopRatedProducts from '../TopRatedProducts/TopRatedProducts'
import Hero from '../Hero/Hero'

import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'



const User_home = () => {
  return (
    <div>


      <Navbar/>
      <Hero/> 
      <Products/> 
      {/* <TopRatedProducts/>  */}
      <Footer/>

    </div>
  )
}

export default User_home