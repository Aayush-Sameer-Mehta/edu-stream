// src/components/ProductList.js
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart } from '../store/cartSlice';
import ProductCard from './ProductCard';
import FilterControls from './FilterControls';

// Replace sample courses with apparel/clothing products!
const products = [
  {
    id: 1,
    name: 'Denim Jacket',
    category: 'Outerwear',
    price: '₹1,299',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&h=500&fit=crop',
  },
  {
    id: 2,
    name: 'Classic T-Shirt',
    category: 'Tops',
    price: '₹499',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&h=500&fit=crop',
  },
  {
    id: 3,
    name: 'Summer Dress',
    category: 'Dresses',
    price: '₹1,599',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&h=500&fit=crop',
  },
  {
    id: 4,
    name: 'Slim Fit Jeans',
    category: 'Bottoms',
    price: '₹999',
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?w=500&h=500&fit=crop',
  },
  {
    id: 5,
    name: 'Hoodie Sweatshirt',
    category: 'Outerwear',
    price: '₹799',
    image: 'https://images.unsplash.com/photo-1503342231744-491c27c2931c?w=500&h=500&fit=crop',
  },
];

export default function ProductList() {
  const [activeFilter, setActiveFilter] = useState('All');
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
  };

  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((product) => product.category === activeFilter);

  const cartItemCount = cart.length;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Gradient Store Header */}
      <div className="bg-gradient-to-r from-blue-400 via-pink-400 to-purple-400 text-white rounded-2xl p-6 text-center mb-8 shadow-lg relative overflow-hidden">
        <h2 className="text-2xl md:text-3xl font-bold">Trendy Threads Collection</h2>
        <p className="text-blue-50 mt-2 text-sm md:text-base opacity-90">
          Stylish clothing for every mood & season – shop your favorites!
        </p>

        {/* Cart Badge */}
        <div className="absolute top-6 right-6 md:top-8 md:right-8">
          <div className="relative inline-block">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m-1.6 0L13 13"
              />
            </svg>
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {cartItemCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <FilterControls activeFilter={activeFilter} onFilterChange={setActiveFilter}
        filters={['All', 'Tops', 'Bottoms', 'Dresses', 'Outerwear']}
      />

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      {/* Cart Sidebar */}
      {cart.length > 0 && (
        <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-md mx-auto border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Your Cart ({cartItemCount})</h3>
          <ul className="mt-4 space-y-3">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between items-center">
                <span className="text-gray-800 dark:text-gray-200">{item.name}</span>
                <button
                  onClick={() => handleRemoveFromCart(item.id)}
                  className="text-red-500 hover:text-red-400 ml-2"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}
