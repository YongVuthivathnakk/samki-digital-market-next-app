'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Star, Shield, MapPin, Calendar, Package, ArrowRight } from 'lucide-react';
import ProductImage from '../../../components/ui/ProductImage';
import FadeIn from '../../../components/ui/FadeIn';
import { formatPrice, getDiscountPercent } from '../../../lib/constants';
import { getSellerById, getProductsBySeller } from '../../../lib/data/mockData';

export default function SellerShopPage() {
  const params = useParams();
  const sellerId = typeof params.id === 'string' ? params.id : params.id?.[0] ?? '';
  const seller = getSellerById(sellerId);
  const products = getProductsBySeller(sellerId);

  if (!seller) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900">Store not found</p>
          <p className="mt-2 text-sm text-gray-500">This seller page doesn&apos;t exist.</p>
          <Link
            href="/marketplace"
            className="mt-4 inline-block rounded-lg bg-sage-green px-6 py-2.5 text-sm font-medium text-white hover:bg-sage-dark transition-colors"
          >
            Browse marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-48 bg-linear-to-r from-forest-charcoal to-forest-charcoal/80 sm:h-56">
        <div
          className="pointer-events-none absolute inset-0 opacity-4"
          style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '500px', backgroundRepeat: 'repeat', filter: 'invert(1)' }}
        />
        <div className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-sage-green/8 blur-3xl" />
      </div>

      {/* Store info card */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeIn>
          <div className="-mt-16 relative rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:flex sm:items-end sm:gap-6 sm:p-8">
            {/* Logo */}
            <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-gray-100 bg-white shadow-sm sm:h-28 sm:w-28">
              <ProductImage
                src={seller.logoUrl || `https://placehold.co/120x120/F5F7F2/2A4D3A?text=${encodeURIComponent(seller.storeName.charAt(0))}`}
                alt={seller.storeName}
                width={80}
                height={80}
                fill={false}
                className="rounded-lg"
              />
            </div>

            <div className="mt-4 flex-1 sm:mt-0">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-semibold text-forest-charcoal sm:text-2xl">
                  {seller.storeName}
                </h1>
                {seller.isVerified && (
                  <span className="flex items-center gap-1 rounded-full bg-sage-green/10 px-2 py-0.5 text-xs font-medium text-sage-green">
                    <Shield className="h-3 w-3" /> Verified
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 max-w-lg">
                {seller.description}
              </p>

              {/* Meta */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-400">
                {seller.overallRating && (
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-muted-gold text-muted-gold" />
                    <span className="font-medium text-gray-700">{seller.overallRating}</span>
                    rating
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Package className="h-3.5 w-3.5" />
                  {seller.totalProducts} products
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Joined {seller.joinedDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  United States
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="mt-4 sm:mt-0">
              <button className="btn-lift rounded-lg bg-sage-green px-5 py-2.5 text-sm font-medium text-white hover:bg-sage-dark">
                Follow
              </button>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Policies */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <FadeIn delay={100}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-gray-100 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Return Policy</p>
              <p className="mt-1.5 text-sm text-gray-600">{seller.policies.returnPolicy}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Shipping Policy</p>
              <p className="mt-1.5 text-sm text-gray-600">{seller.policies.shippingPolicy}</p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Products */}
      <div className="mx-auto mt-12 max-w-7xl px-4 pb-16 sm:px-6">
        <FadeIn delay={150}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-forest-charcoal">
              All products <span className="text-gray-400 font-normal">({products.length})</span>
            </h2>
          </div>
        </FadeIn>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product, i) => (
            <FadeIn key={product.id} delay={i * 60}>
              <Link href={`/product/${product.id}`} className="group">
                <div className="img-hover-overlay relative aspect-square overflow-hidden rounded-lg bg-gray-50">
                  <ProductImage
                    src={product.imageUrls[0] || `https://placehold.co/400x400/F5F7F2/9CAF88?text=${encodeURIComponent(product.name.split(' ').slice(0, 2).join('+'))}`}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  {product.originalPrice && getDiscountPercent(product.price, product.originalPrice) > 0 && (
                    <span className="absolute left-3 top-3 rounded bg-forest-charcoal px-2 py-0.5 text-[11px] font-semibold text-white">
                      -{getDiscountPercent(product.price, product.originalPrice)}%
                    </span>
                  )}
                  {product.stock === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                      <span className="text-sm font-medium text-gray-500">Sold out</span>
                    </div>
                  )}
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-medium text-gray-900 group-hover:text-forest-charcoal line-clamp-1">
                    {product.name}
                  </h3>
                  {product.rating != null && (
                    <div className="mt-1 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-muted-gold text-muted-gold" />
                      <span className="text-xs text-gray-600">{product.rating}</span>
                    </div>
                  )}
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-gray-900">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {products.length === 0 && (
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">This seller doesn&apos;t have any products yet.</p>
            <Link
              href="/marketplace"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-sage-green hover:text-sage-dark"
            >
              Browse marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
