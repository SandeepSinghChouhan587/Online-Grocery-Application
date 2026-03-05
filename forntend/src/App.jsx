import React from 'react'
import {Routes,Route, useLocation} from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Product from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import Navbar from './components/Navbar'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import Login from './models/Login'
import MyOrders from './pages/MyOrders'
import {useEffect} from 'react'
import ProductCategory from './pages/ProductCategory'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import AddAddress from './pages/AddAddress'
import AddProduct from './pages/seller/AddProducts'
import Orders from './pages/seller/Orders'
import ProductList from './pages/seller/ProductList'
import SellerLayout from './pages/seller/SellerLayout'
import SellerLogin from './components/seller/SellerLogin'

function App() {
  const {isSeller,showUserLogin,setUser} = useContext(AppContext);

  useEffect(() => {
   const checklogin = localStorage.getItem('login')
  if(checklogin){
    return  setUser(true);
  }else{
    return;
  }
  },[])
  
  const isSellerPath = useLocation().pathname.includes('seller');
  return (
    <div className='text-default min-h-screen'>
      <div className='px-6 md:px-16 lg:px-24 xl:px-32'>
     {isSellerPath ? null: <Navbar/>}
     {showUserLogin ?<Login/>:null}
     <Toaster/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Products' element={<Product/>}/>
        <Route path='/Products/category/:id' element={<ProductDetails/>}/>
        <Route path='/Products/:category' element={<ProductCategory/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/my-orders' element={<MyOrders/>}/>
        <Route path='/add-address' element={<AddAddress/>}/>

        {/* Seller Routes */}
        <Route path='/seller' element={isSeller ? <SellerLayout/>:<SellerLogin/>}>
         <Route index path='add-products' element={isSeller ? <AddProduct/> : null}/>
         <Route path='orders' element={isSeller ? <Orders/> : null}/>
         <Route path='product-list' element={isSeller ? <ProductList/> : null}/>
        </Route>
       </Routes>
      </div>
      {isSellerPath ? null: <Footer/>}
    </div>
  )
}

export default App