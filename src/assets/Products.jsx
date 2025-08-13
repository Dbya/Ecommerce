
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
const Products = () => {
  const [products, setProducts] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [sortType, setSortType] = useState('');

  // Fetching all products on page load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    fetchProducts();
  }, []);

  // Apply filtering
  const filteredProducts = products.filter(product => {
    if (filterType === 'all') return true;
    return product.category === filterType;
  });

  // Apply sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortType) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'az':
        return a.title.localeCompare(b.title);
      case 'za':
        return b.title.localeCompare(a.title);
      case 'rating':
        return b.rating.rate - a.rating.rate;
      default:
        return 0;
    }
  });

  return (
    <div className="p-4">
      {/* Filter by Category */}
      <div className="flex flex-wrap gap-4 mb-4">
        <select
          onChange={(e) => setFilterType(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="all">All Categories</option>
          <option value="men's clothing">Men</option>
          <option value="women's clothing">Women</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
        </select>

        {/* Sort Options */}
        <select
          onChange={(e) => setSortType(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="az">Alphabet: A-Z</option>
          <option value="za">Alphabet: Z-A</option>
          <option value="rating">Rating: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {sortedProducts.map((product) => (
        //   <div key={product.id} className="border p-4 rounded shadow">
        //     <img
        //       src={product.image}
        //       alt={product.title}
        //       className="h-40 mx-auto object-contain"
        //     />
        //     <h2 className="text-lg font-semibold mt-2">{product.title}</h2>
        //     <p className="text-sm text-gray-600">{product.category}</p>
        //     <p className="font-bold mt-1">${product.price}</p>
        //     <p className="text-sm">⭐ {product.rating.rate}</p>
        //      {/* <p className="text-sm">⭐ {product.rating.rate} ({product.rating.count})</p> */}
        //   </div>
        <Link to={`/products/${product.id}`}>
         <div key={product.id} className="border p-4 rounded shadow">
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />
            <h2 className="text-lg font-semibold mt-2 line-clamp-1">{product.title}</h2>
            <p className="text-sm ">{product.category}</p>
            <p className="font-bold mt-1">${product.price}</p>
            <p className="text-sm">⭐ {product.rating.rate}</p>
             {/* <p className="text-sm">⭐ {product.rating.rate} ({product.rating.count})</p> */}
          </div>
        </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;

