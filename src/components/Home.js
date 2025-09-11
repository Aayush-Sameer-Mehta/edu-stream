// src/components/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-8 py-12">
      {/* 🔥 Gradient Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 via-pink-500 to-purple-600 text-white rounded-2xl p-8 text-center mb-12 shadow-lg border border-blue-400">
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome to <span className="text-white">Trendy Threads</span>
        </h1>
        <p className="mt-4 text-blue-100 text-lg opacity-90">
          Discover the latest fashion and elevate your style with exclusive collections.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">🖼️ Fashion Media</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Browse runway videos and listen to our store ambience for a true fashion feel.
          </p>
          <Link
            to="/media"
            className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:underline"
          >
            Explore Media
          </Link>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">👗 Products</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Shop our curated collections and find pieces that match your unique style.
          </p>
          <Link
            to="/products"
            className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:underline"
          >
            View Products
          </Link>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">💳 Pricing & Plans</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Choose from flexible pricing options and exclusive membership benefits.
          </p>
          <Link
            to="/pricing"
            className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:underline"
          >
            See Plans
          </Link>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-12 p-8 bg-gradient-to-r from-blue-500 via-pink-500 to-purple-600 text-white rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold">Ready to Update Your Wardrobe?</h2>
        <p className="mt-2 opacity-90">
          Join thousands of fashion enthusiasts finding their perfect fit.
        </p>
        <Link
          to="/signup"
          className="mt-6 inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
