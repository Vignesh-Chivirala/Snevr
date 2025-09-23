import React from 'react'

const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-4">Snevr</h3>
          <div className="flex space-x-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-8 h-8 bg-white rounded-full"></div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">About</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Our Story</li><li>Careers</li><li>Press</li><li>Investors</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Help</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Customer Service</li><li>Size Guide</li><li>Track Order</li><li>Returns</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Terms</li><li>Privacy</li><li>Shipping</li><li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>Copyright © 2025 Snevr. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;


