import React from 'react'
import AdminNavbar from '../AdminNavbar/AdminNavbar'
import AdminHero from '../AdminHero/AdminHero'
import Footer from '../../User/Footer/Footer'
import AdminFooter from '../AdminFooter/AdminFooter'



const Admin_home = () => {
  return (
    <div>
        {/* <h3><a href=''>Login</a></h3> */}
        
        <AdminNavbar/>
        <AdminHero/>
        
        <AdminFooter/>

        
        
    </div>
    
  )
}

export default Admin_home