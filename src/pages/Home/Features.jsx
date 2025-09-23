import { Truck, RotateCcw, Shield } from 'lucide-react';

const Features = () => (
  <section className="py-16 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-center mb-12">We Supported By</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <Truck className="w-12 h-12 mx-auto mb-4 text-black" />
          <h3 className="font-semibold mb-2">FAST & FREE SHIPPING</h3>
          <p className="text-gray-600">Free shipping on orders over $50</p>
        </div>
        <div>
          <RotateCcw className="w-12 h-12 mx-auto mb-4 text-black" />
          <h3 className="font-semibold mb-2">30 DAYS RETURNS POLICY</h3>
          <p className="text-gray-600">Return within 30 days</p>
        </div>
        <div>
          <Shield className="w-12 h-12 mx-auto mb-4 text-black" />
          <h3 className="font-semibold mb-2">TOP QUALITY PRODUCTS</h3>
          <p className="text-gray-600">Premium quality guaranteed</p>
        </div>
      </div>
    </div>
  </section>
);

export default Features;
