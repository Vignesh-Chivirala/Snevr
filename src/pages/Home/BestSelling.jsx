import React from 'react'

import ShoeCard from './ShoeCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BestSelling = ({ bestSelling }) => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between mb-8">
        <h2 className="text-3xl font-bold">Best Selling Shoes</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>1/8</span>
          <ChevronLeft className="w-4 h-4 cursor-pointer" />
          <ChevronRight className="w-4 h-4 cursor-pointer" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bestSelling.map((shoe, index) => (
          <ShoeCard key={shoe.id} shoe={shoe} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default BestSelling;
