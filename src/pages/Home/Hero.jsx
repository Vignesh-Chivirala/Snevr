import React from 'react'
import { assets } from '../../assets/assets.js';
const brands = [
  "Nike","adidas","Reebok", "PUMA"
];


const Hero = () => (
 <>
  <section className="bg-gradient-to-b from-gray-100 to-gray-50 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl font-bold mt-6">
            Fresh Kicks,<br />
            <span className="bg-gradient-to-r red-600 bg-red-600 bg-clip-text text-transparent">
              Fresh Moves
            </span>
          </h1>
          <p className="mt-6 text-gray-600 max-w-md">
            Step into a world where function meets fashion, and every stride is a statement.
          </p>
          <button className="mt-6 bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 transition-colors">
            Start Shopping →
          </button>
        </div>
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-96 h-64 bg-gradient-to-br rounded-3xl shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white text-xl font-bold">
                <img className='w-96 h-64 rounded-3xl shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500' src={assets.Nike} alt="hero" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Brands */}
   <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-center mb-12">
        Trusted By Top Companies
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
        {brands.map((brand, index) => (
          <div key={index} className="flex items-center justify-center h-16 grayscale hover:grayscale-0 transition-all">
            <div className="text-lg font-bold text-gray-400 hover:text-gray-900">{brand}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
  </>
);

export default Hero;
