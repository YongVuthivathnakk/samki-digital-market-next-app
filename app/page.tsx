"use client"

import { useState, useEffect } from 'react';
import { ProductHero } from './components/ProductHero';
import { ProductInfo } from './components/ProductInfo';
import { ProductTabs } from './components/ProductTabs';
import { StickyCartBar } from './components/StickyCartBar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export default function App() {
  const [showStickyCart, setShowStickyCart] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCart(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header />

      <main className="max-w-[1600px] mx-auto px-4 lg:px-12">
        {/* Product Hero Section */}
        <div className="py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-16">
            {/* Left: Product Images */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <ProductHero />
            </div>

            {/* Right: Product Info */}
            <div>
              <ProductInfo />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-16 border-t border-gray-200"></div>

        {/* Product Details Tabs */}
        <div className="pb-16">
          <ProductTabs />
        </div>

        {/* You May Also Like Section */}
        <div className="pb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              You May Also Like
              <span className="block text-lg text-gray-500 font-normal mt-1">ផលិតផលស្រដៀងគ្នា</span>
            </h2>
            <a href="#" className="text-emerald-700 hover:text-emerald-800 font-semibold">View All →</a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'Jasmine Rice 25KG', price: '82,000៛', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400' },
              { name: 'White Rice 10KG', price: '35,000៛', image: 'https://images.unsplash.com/photo-1613758235256-43a7bdc21d82?w=400' },
              { name: 'Organic Rice 50KG', price: '175,000៛', image: 'https://images.unsplash.com/photo-1710256198508-41630f431e35?w=400' },
              { name: 'Premium Rice 25KG', price: '95,000៛', image: 'https://images.unsplash.com/photo-1707235163363-decebf256eb5?w=400' }
            ].map((product, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative bg-white rounded-2xl border border-gray-200 overflow-hidden mb-3 hover:shadow-xl transition-all">
                  <div className="aspect-square">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-700">
                    New
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-emerald-700 transition-colors">{product.name}</h3>
                <p className="text-emerald-700 font-bold text-lg">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />

      {/* Sticky Cart Bar */}
      {showStickyCart && <StickyCartBar />}
    </div>
  );
}
