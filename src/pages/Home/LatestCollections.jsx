import React from 'react'

import { useState } from 'react';
import ShoeCard from './ShoeCard';



const LatestCollection = ({ shoes }) => {
  const [selectedCategory, setSelectedCategory] = useState('All Arrivals');
  const categories = ['All Arrivals', 'Popular', 'Male', 'FEMALE', 'CHILDREN'];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8">Explore Our Latest Collection</h2>
        
        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === category
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shoes.map((shoe, index) => (
            <ShoeCard key={shoe.id} shoe={shoe} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestCollection;
