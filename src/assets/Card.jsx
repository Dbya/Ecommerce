import React from "react";
import { Link } from "react-router";
const Card = ({product}) => {
    console.log("i m the product in the crad",product)
  return (
    <>
    <Link to={`/products/${product.id}`} >
    <div class="max-w-sm rounded overflow-hidden shadow-lg m-4">
        <img
          class="w-full h-48 object-cover"
          src={product.image}
          alt="Product Image"
        />
        <div class="px-6 py-4">
          <div class="font-bold text-xl mb-2 line-clamp-1 ">
            {product.title}
          </div>
          <p class="text-gray-700 text-base line-clamp-2">
            {product.description}
          </p>
        </div>
        <div class="px-6 pt-4 pb-2 ">
          
          <p className="font-bold mt-1">${product.price}</p>
            <p className="text-sm">⭐ {product.rating.rate}</p>
          
        </div>
      </div>
    </Link>
      {/* <div class="max-w-sm rounded overflow-hidden shadow-lg m-4">
        <img
          class="w-full h-48 object-cover"
          src={product.image}
          alt="Product Image"
        />
        <div class="px-6 py-4">
          <div class="font-bold text-xl mb-2">
            {product.title}
          </div>
          <p class="text-gray-700 text-base line-clamp-3">
            {product.description}
          </p>
        </div>
        <div class="px-6 pt-4 pb-2 flex justify-between items-center">
          <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
            {product.price}
          </span>
          <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Add to Cart
          </button>
        </div>
      </div> */}
    </>
  );
};

export default Card;
