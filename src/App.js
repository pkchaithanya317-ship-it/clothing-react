import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import logo from './logo.svg';
// import Navbar from './Components/Navbar/Navbar';
// import Hero from './Components/Hero/Hero';
// import Products from './Components/User/Products/Products';
// import TopRatedProducts from './Components/User/TopRatedProducts/TopRatedProducts';
// import Home from './Components/Admin/Home/Home';
import User_home from './Components/User/User_Home/User_home';
import Login from './Components/Admin/Login/Login';
// import Admin_home from './Components/Admin/AdminNavbar/AdminNavbar'
import Admin_home from './Components/Admin/Home/Admin_home';

import Registration from './Components/User/Registration/Registration';
import AddCategory from './Components/Admin/Category/AddCategory';
import AddProduct from './Components/Admin/AddProduct/AddProduct';
import Notifications from './Components/Admin/Notification/Notifications';
import ViewCategory from './Components/Admin/Category/ViewCategory';
import ViewProducts from './Components/Admin/AddProduct/ViewProducts';
import ViewNotification from './Components/Admin/Notification/ViewNotification';
import TopRatedProducts from './Components/User/TopRatedProducts/TopRatedProducts';
import Products from './Components/User/Products/Products';
import Order from './Components/Admin/Order/Order';
import OrderMore from './Components/Admin/Order/OrderMore';
import KidsWear from './Components/User/KidsWear/KidsWear';
import MensWear from './Components/User/MensWear/MensWear';
import ViewRegisteredUser from './Components/Admin/ViewRegisteredUser/ViewRegisteredUser';
import WomensWear from './Components/User/WomensWear/WomensWear';
import ViewCart from './Components/User/Cart/ViewCart';
import ViewOrder from './Components/User/UserOrder/ViewOrder';
import ViewOrderMore from './Components/User/UserOrder/ViewOrderMore';
import AdminHero from './Components/Admin/AdminHero/AdminHero';
import Search from './Components/Search/Search';
import { useState } from 'react';
import Payment from './Components/User/Payment/Payment';
import EditProduct from './Components/Admin/AddProduct/EditProduct';
import EditCategory from './Components/Admin/Category/EditCategory';
import ProductDetails from './Components/User/ProductDetails/ProductDetails';
import AddRating from './Components/User/AddRating/AddRating';

function App() {


  return (
    <BrowserRouter>
    <div className="App"></div>
    {/* <div >
      <Navbar/>
      <Hero/>
      <Products/>
      <TopRatedProducts/>

    </div> */}
    <Routes>
      <Route path="/" element={<User_home/>} />
       <Route path="/Login" element={<Login/>} />
      <Route path="/Admin_home" element={<Admin_home/>} /> 
      <Route path='/Registration' element={<Registration/>}/>
      <Route path='/AddCategory'element={<AddCategory/>}/>
      <Route path='/AddProduct' element={<AddProduct/>}/>
      <Route path='/Notifications' element={<Notifications/>}/>
      <Route path='/ViewCategory' element={<ViewCategory/>}/>
      <Route path='/ViewProducts' element={<ViewProducts/>}/>
      <Route path='/ViewNotification' element={<ViewNotification/>}/>
      <Route path='/TopRatedProducts' element={<TopRatedProducts/>}/>
      {/* <Route path='/Products' element={<Products/>}/> */}
      <Route path='/Order' element={<Order/>}/>
      <Route path='/OrderMore/:ordermoreid' element={<OrderMore/>}/>
      <Route path='/KidsWear' element={<KidsWear/>}/>
      <Route path='/MensWear' element={<MensWear/>}/>
      <Route path='/ViewRegisteredUser' element={<ViewRegisteredUser/>}/>
      <Route path='/WomensWear' element={<WomensWear/>}/>
      <Route path='/ViewCart' element={<ViewCart/>}/>
      <Route path='/ViewOrder' element={<ViewOrder/>}/>
      <Route path='/ViewOrderMore/:orderid' element={<ViewOrderMore/>}/>
      {/* <Route path='/AdminHero' element={<AdminHero/>}/> */}
      <Route path='/search_products' element={<Search/>}/>
      <Route path='/Payment' element={<Payment/>}/>
      <Route path='/EditProduct/:id' element={<EditProduct/>}/>
      <Route path='/EditCategory/:id' element={<EditCategory/>}/>
      <Route path="/product/:id" element= {<ProductDetails/>}/>
      <Route path="/AddRating/:id" element={<AddRating />} />
      
      
     

     


    </Routes>
   </BrowserRouter>

  );
}

export default App;
