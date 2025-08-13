import React from 'react'
import { Link} from 'react-router-dom'
const Navbar = () => {
  return (
   <>
   <nav class="bg-gray-800 p-4">
  <div class="container mx-auto flex items-center justify-between">
    <a href="#" class="text-white text-2xl font-bold">
     Ecommerce
    </a>

    <div class="hidden md:flex space-x-6 text-white">
      <Link to="/"  class="hover:text-gray-400">Home</Link>
      <Link to="/products" class="hover:text-gray-400">Products</Link>
      <a href="#" class="hover:text-gray-400">Cart</a>
    </div>

    <div class="flex items-center">
      <input type="text" placeholder="Search..." class="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <button class="bg-blue-500 text-white p-2 ml-2 rounded-md hover:bg-blue-600">
        Search
      </button>
    </div>
  </div>
</nav>
   </>
  )
}

export default Navbar
