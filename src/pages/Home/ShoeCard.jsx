import React from 'react'

import { Heart, Star } from 'lucide-react';


const ShoeCard = ({ shoe, index }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group">
    <div className="relative mb-4">
      <div className="bg-gray-100 rounded-xl h-48 flex items-center justify-center mb-4 overflow-hidden">
        <img src={shoe.image} alt={shoe.name} className="h-24 w-32 object-contain" />
      </div>
      <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
        <Heart className="w-4 h-4 text-gray-600" />
      </button>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-sm text-gray-800">{shoe.name}</h3>
        <span className="text-lg font-bold">${shoe.price}</span>
      </div>
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <div className="flex justify-between">
        <div className="flex gap-1">
          <div className="w-4 h-4 bg-red-500 rounded-full border" />
          <div className="w-4 h-4 bg-blue-500 rounded-full border" />
          <div className="w-4 h-4 bg-green-500 rounded-full border" />
        </div>
        <button className="px-3 py-1 bg-black text-white text-xs rounded-md hover:bg-gray-800">
          Add to Bag
        </button>
      </div>
    </div>
  </div>
);

export default ShoeCard;
