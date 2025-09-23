import React from 'react'

import { Heart, ShoppingCart } from 'lucide-react';

const Navbar = () => (
  <div className="bg-white shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <div className="text-xl font-bold">Snevr</div>
          <nav className="hidden md:flex space-x-8">
            {["Men", "Women", "Children", "New Collections", "Archives", "Search"].map((item) => (
              <a key={item} href="#" className="text-gray-700 hover:text-black">
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Heart className="w-6 h-6 text-gray-600 cursor-pointer" />
          <ShoppingCart className="w-6 h-6 text-gray-600 cursor-pointer" />
          <button className="bg-black text-white px-4 py-2 rounded-md text-sm">
            About
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Navbar;
