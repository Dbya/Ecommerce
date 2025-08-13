import React from 'react'
import Navbar from './navbar/Navbar'
import Home from './Home'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetail from './ProductDetail';
import Products from './Products';
import Cart from './navbar/Cart';

const All = () => {
  return (
    <div> <BrowserRouter>
    <Navbar />
    <Routes>
         <Route path="/" element={<Home />} />
         <Route path='/products/:id' element={<ProductDetail />} />
         <Route path="/products"  element={<Products />} />
         <Route path='/products/cart' element={<Cart />} />
    </Routes>
      
    </BrowserRouter>
        
      
    </div>
  )
}

export default All
