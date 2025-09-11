// src/components/Dashboard.js
import React from 'react';

export default function Dashboard() {
  // Mock clothing sales/stock data
  const stockProgress = [
    { name: 'Denim Jacket', progress: 70, status: 'Low Stock' },
    { name: 'Classic T-Shirt', progress: 95, status: 'In Stock' },
    { name: 'Summer Dress', progress: 40, status: 'Almost Out' },
    { name: 'Slim Fit Jeans', progress: 60, status: 'Low Stock' },
    { name: 'Hoodie Sweatshirt', progress: 85, status: 'In Stock' },
  ];

  const recentActivity = [
    { action: 'Item Sold', product: 'Summer Dress', time: '5 mins ago' },
    { action: 'Stock Updated', product: 'Slim Fit Jeans', time: '30 mins ago' },
    { action: 'Item Sold', product: 'Denim Jacket', time: '2 hours ago' },
    { action: 'Item Sold', product: 'Classic T-Shirt', time: '4 hours ago' },
  ];

  const stats = {
    totalProducts: 5,
    itemsSoldToday: 23,
    lowStock: 2,
    itemsInStock: 3,
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* 🔥 Gradient Store Admin Header */}
      <div className="bg-gradient-to-r from-blue-400 via-pink-400 to-purple-500 text-white rounded-2xl p-6 text-center mb-8 shadow-lg border border-blue-300">
        <h2 className="text-2xl md:text-3xl font-bold">Store Dashboard</h2>
        <p className="text-blue-50 mt-2 text-sm md:text-base opacity-90">
          Track your clothing inventory and sales at a glance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Products', value: stats.totalProducts },
          { label: 'Items Sold Today', value: stats.itemsSoldToday, highlight: true },
          { label: 'Low Stock', value: stats.lowStock },
          { label: 'In Stock', value: stats.itemsInStock, highlight: true },
        ].map((stat, i) => (
          <div
            key={i}
            className={`p-6 rounded-xl ${
              stat.highlight
                ? 'bg-gradient-to-br from-pink-500 to-purple-700 text-white'
                : 'bg-gray-800 text-gray-100'
            } shadow-lg`}
          >
            <h3 className="text-sm font-medium opacity-90">{stat.label}</h3>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stock Progress */}
        <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Stock Levels</h3>
          <div className="space-y-6">
            {stockProgress.map((item, index) => (
              <div key={index} className="bg-gray-700 p-4 rounded-lg">
                <div className="flex justify-between text-sm text-gray-200 mb-2">
                  <span>{item.name}</span>
                  <span>{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2.5">
                  <div
                    className="bg-blue-400 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-400 mt-1 block">
                  Status: {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Shop Activity */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Store Activity</h3>
          <ul className="space-y-4">
            {recentActivity.map((activity, index) => (
              <li
                key={index}
                className="border-l-4 border-blue-400 pl-4 py-1 text-sm text-gray-300"
              >
                <strong className="text-white">{activity.action}</strong>
                <div className="text-gray-400 text-xs mt-1">
                  {activity.product} • {activity.time}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
