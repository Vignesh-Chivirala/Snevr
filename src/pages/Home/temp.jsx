import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Truck, RotateCcw, Shield, ChevronLeft, ChevronRight } from 'lucide-react';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Arrivals');

  const brands = [
    { name: 'FILA', logo: '/brands/fila.png' },
    { name: 'VANS', logo: '/brands/vans.png' },
    { name: 'adidas', logo: '/brands/adidas.png' },
    { name: 'New Balance', logo: '/brands/nb.png' },
    { name: 'Under Armour', logo: '/brands/ua.png' },
    { name: 'Reebok', logo: '/brands/reebok.png' },
    { name: 'CHANEL', logo: '/brands/chanel.png' },
    { name: 'PUMA', logo: '/brands/puma.png' }
  ];

  const shoes = [
    { id: 1, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe1.jpg', color: 'Red/White' },
    { id: 2, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe2.jpg', color: 'Black/White' },
    { id: 3, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe3.jpg', color: 'Green/Blue' },
    { id: 4, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe4.jpg', color: 'Pink/Purple' },
    { id: 5, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe5.jpg', color: 'Yellow/Black' },
    { id: 6, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe6.jpg', color: 'Red/Black' },
    { id: 7, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe7.jpg', color: 'Red/Blue' },
    { id: 8, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe8.jpg', color: 'Navy/White' },
    { id: 9, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/shoe9.jpg', color: 'Green/White' }
  ];

  const bestSelling = [
    { id: 10, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/best1.jpg', color: 'Multi' },
    { id: 11, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/best2.jpg', color: 'Black/Orange' },
    { id: 12, name: 'Air Max Pro Air Max Pro', price: 500, rating: 5, image: '/shoes/best3.jpg', color: 'White/Red' }
  ];

  const categories = ['All Arrivals', 'Popular', 'Male', 'FEMALE', 'CHILDREN'];

  const ShoeCard = ({ shoe, index }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative mb-4">
        <div className="bg-gray-100 rounded-xl h-48 flex items-center justify-center mb-4 overflow-hidden">
          <div 
            className={`w-32 h-24 rounded-lg shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
            style={{
              background: index % 9 === 0 ? 'linear-gradient(135deg, #ef4444, #ffffff)' :
                         index % 9 === 1 ? 'linear-gradient(135deg, #1f2937, #ffffff)' :
                         index % 9 === 2 ? 'linear-gradient(135deg, #22c55e, #3b82f6)' :
                         index % 9 === 3 ? 'linear-gradient(135deg, #ec4899, #8b5cf6)' :
                         index % 9 === 4 ? 'linear-gradient(135deg, #f59e0b, #1f2937)' :
                         index % 9 === 5 ? 'linear-gradient(135deg, #ef4444, #1f2937)' :
                         index % 9 === 6 ? 'linear-gradient(135deg, #ef4444, #3b82f6)' :
                         index % 9 === 7 ? 'linear-gradient(135deg, #1e40af, #ffffff)' :
                         'linear-gradient(135deg, #22c55e, #ffffff)'
            }}
          />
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
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-red-500 rounded-full border border-gray-300"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full border border-gray-300"></div>
            <div className="w-4 h-4 bg-green-500 rounded-full border border-gray-300"></div>
          </div>
          <button className="px-3 py-1 bg-black text-white text-xs rounded-md hover:bg-gray-800 transition-colors">
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="text-xl font-bold">Friendify</div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-700 hover:text-black">Men</a>
                <a href="#" className="text-gray-700 hover:text-black">Women</a>
                <a href="#" className="text-gray-700 hover:text-black">Children</a>
                <a href="#" className="text-gray-700 hover:text-black">New Collections</a>
                <a href="#" className="text-gray-700 hover:text-black">Archives</a>
                <a href="#" className="text-gray-700 hover:text-black">Search</a>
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
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-100 to-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-600 tracking-wide">AIR FORCE</p>
                  <p className="text-sm text-gray-500">SKY STRIKER</p>
                  <p className="text-sm text-gray-500">AERO STEP</p>
                </div>
                <div>
                  <h1 className="text-6xl font-bold text-gray-900 leading-tight">
                    STEP INTO
                    <br />
                    <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                      SHOESTYLE
                    </span>
                  </h1>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>2028 - PRE-2021</span>
                </div>
                <div className="pt-4">
                  <p className="text-gray-600 mb-6 max-w-md">
                    Step into a world where function meets fashion, and every stride is a statement. Gear up with the best in athletic footwear.
                  </p>
                  <button className="bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 transition-colors">
                    Start Shopping →
                  </button>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-96 h-64 bg-gradient-to-br from-black via-gray-800 to-orange-500 rounded-3xl shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-xl font-bold">Hero Shoe</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Trusted By Top Companies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {brands.map((brand, index) => (
              <div key={index} className="flex items-center justify-center h-16 grayscale hover:grayscale-0 transition-all">
                <div className="text-lg font-bold text-gray-400 hover:text-gray-900">
                  {brand.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Collection */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Explore Our Latest Collection
          </h2>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {shoes.map((shoe, index) => (
              <ShoeCard key={shoe.id} shoe={shoe} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Coupon Banner */}
      <section className="py-8 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-8 text-white overflow-hidden">
            <div className="flex items-center space-x-2 animate-pulse">
              <span className="text-lg font-bold">50% OFF COUPON "PACEPRO50"</span>
              <div className="w-8 h-6 bg-white rounded"></div>
            </div>
            <div className="flex items-center space-x-2 animate-pulse">
              <span className="text-lg font-bold">GET 50% OFF COUPON "PACEPRO50"</span>
              <div className="w-8 h-6 bg-white rounded"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Selling */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Best Selling Shoes</h2>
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

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            We Supported By
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">FAST & FREE SHIPPING</h3>
              <p className="text-gray-600">Free shipping on orders over $50</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">30 DAYS RETURNS POLICY</h3>
              <p className="text-gray-600">Return within 30 days</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">TOP QUALITY PRODUCTS</h3>
              <p className="text-gray-600">Premium quality guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Collection */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Top Collection List</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>1/8</span>
              <ChevronLeft className="w-4 h-4 cursor-pointer" />
              <ChevronRight className="w-4 h-4 cursor-pointer" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Classic Shoes</h3>
                  <p className="text-gray-300">Timeless designs</p>
                </div>
              </div>
            </div>
            <div className="relative h-64 bg-gradient-to-br from-gray-600 to-gray-800 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Sport Collection</h3>
                  <p className="text-gray-300">Performance focused</p>
                </div>
              </div>
            </div>
            <div className="relative h-64 bg-gradient-to-br from-gray-700 to-black rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Limited Edition</h3>
                  <p className="text-gray-300">Exclusive releases</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Friendify</h3>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-white rounded-full"></div>
                <div className="w-8 h-8 bg-white rounded-full"></div>
                <div className="w-8 h-8 bg-white rounded-full"></div>
                <div className="w-8 h-8 bg-white rounded-full"></div>
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Our Story</li>
                <li>Careers</li>
                <li>Press</li>
                <li>Investors</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Help</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Customer Service</li>
                <li>Size Guide</li>
                <li>Track Your Order</li>
                <li>Returns</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Shipping</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>Copyright © 2024 Friendify. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;