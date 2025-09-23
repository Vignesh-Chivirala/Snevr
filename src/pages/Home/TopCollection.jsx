import React from 'react'

import { ChevronLeft, ChevronRight } from 'lucide-react';

const TopCollection = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between mb-8">
        <h2 className="text-3xl font-bold">Top Collection List</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>1/8</span>
          <ChevronLeft className="w-4 h-4 cursor-pointer" />
          <ChevronRight className="w-4 h-4 cursor-pointer" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Classic Shoes", "Sport Collection", "Limited Edition"].map((title, i) => (
          <div key={i} className="relative h-64 bg-gradient-to-br from-gray-700 to-black rounded-2xl overflow-hidden">
            <div className="absolute inset-0 flex items-end p-6">
              <div className="text-white">
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-300">Collection {i+1}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TopCollection;
