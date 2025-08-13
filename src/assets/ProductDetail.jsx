import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
const ProductDetail = () => {
    const {id}=useParams()
    console.log("i m  clicked id",id)
    const [quantity, setQuantity] = useState(1); 
    const[singleBlog,setSingleBlog]=useState({})
    const fetchSingleBlog = async()=>{
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
    console.log("i m sibgle data you fetched",response)
    setSingleBlog(response.data)
    }

    useEffect(()=>{
        fetchSingleBlog()
    },[id])
    const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <>
     <div className="container mx-auto p-4 flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-10">
      <div className="w-full md:w-1/2 flex justify-center">
        <img src={singleBlog.image}  className="w-140 h-120 object-contain rounded-lg shadow-lg" />
      </div>
      <div className="w-full md:w-1/2">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">{singleBlog.title}</h1>
        {/* <p className="text-lg text-gray-600 mb-2">{singleBlog.category}</p> */}
        <p className="text-2xl font-semibold text-green-600 mb-2">${singleBlog.price}</p>
        <p className="text-gray-700 leading-relaxed mb-4">{singleBlog.description}</p>
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-yellow-400">★ {singleBlog.rating?.rate}</span>
          <span className="text-gray-500">({singleBlog.rating?.count} reviews)</span>
        </div>
        {/* ✅ Stock */}
        <p className="text-sm text-green-600 font-medium mb-4">
          {singleBlog.rating?.count > 0 ? 'In Stock' : 'Out of Stock'}
        </p>

        {/* ➕➖ Quantity Selector */}
        <div className="flex items-center space-x-3 mb-6">
          <button
            onClick={handleDecrease}
            className="bg-blue-100 px-2 py-1 rounded text-lg font-bold hover:bg-gray-200"
          >
            -
          </button>
          <span className="text-xl font-semibold">{quantity}</span>
          <button
            onClick={handleIncrease}
            className="bg-blue-100 px-2 py-1 rounded text-lg font-bold hover:bg-gray-200"
          >
            +
          </button>
        </div>
        <Link to="/products/cart" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg">
          Add to Cart
        </Link>
      </div>
    </div>
    </>
  )
}

export default ProductDetail
