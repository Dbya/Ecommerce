import axios from 'axios'
import React, {useEffect, useState } from 'react'
import Card from './Card'

const Home = () => {
    const[product,setProduct]=useState([])

const fetchProduct=async()=>{
  const response= await axios.get("https://fakestoreapi.com/products")
  console.log("i m response",response.data)
  const allProducts=response.data
//   setProduct(response.data)
// Unique category-wise ek ek product matra
    const seenCategories = new Set();
    const filtered = [];
    for (let product of allProducts) {
      if (!seenCategories.has(product.category)) {
        filtered.push(product);
        seenCategories.add(product.category);
      }
    }

    setProduct(filtered);
}

    useEffect(()=>{
     fetchProduct()
    },[])
  return (
    <div className="container mx-auto  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {product.length >0 ? (
        product.map((product)=>{
        return <Card key={product.id} product={product} />
        })
      ):"oppss No product yet........"}
    </div>
  )
}

export default Home
