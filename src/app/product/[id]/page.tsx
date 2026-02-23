'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Star,
  Heart,
  ShoppingBag,
  Check,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  Shield,
  Leaf,
  ChevronRight,
} from 'lucide-react';
import ProductImage from '../../../components/ui/ProductImage';
import FadeIn from '../../../components/ui/FadeIn';
import { useCart } from '../../../components/providers/CartProvider';
import { formatPrice, getDiscountPercent } from '../../../lib/constants';
import { getProductById, getSellerById, getReviewsByProduct, getProductsBySeller } from '../../../lib/data/mockData';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = typeof params.id === 'string' ? params.id : params.id?.[0] ?? '';
  const product = getProductById(productId);
  const seller = product ? getSellerById(product.sellerId) : undefined;
  const reviews = product ? getReviewsByProduct(product.id) : [];
  const relatedProducts = product
    ? getProductsBySeller(product.sellerId)
        .filter((p) => p.id !== product.id)
        .slice(0, 4)
    : [];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'reviews'>('description');
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900">Product not found</p>
          <p className="mt-2 text-sm text-gray-500">The product you&apos;re looking for doesn&apos;t exist.</p>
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

  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleAdd = () => {
    if (product.stock === 0) return;
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    const id = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(id);
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : product.rating?.toFixed(1) ?? '0';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-gray-400">
        <Link href="/marketplace" className="hover:text-forest-charcoal transition-colors">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/marketplace?category=${product.category.toLowerCase()}`} className="hover:text-forest-charcoal transition-colors">
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-gray-600 truncate max-w-48">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Images */}
        <FadeIn direction="left">
          <div className="space-y-3">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
              <ProductImage
                src={product.imageUrls[selectedImage] || `https://placehold.co/800x800/F5F7F2/9CAF88?text=${encodeURIComponent(product.name.split(' ').slice(0, 2).join('+'))}`}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 rounded-md bg-forest-charcoal px-2.5 py-1 text-xs font-semibold text-white">
                  -{discount}%
                </span>
              )}
            </div>
            {product.imageUrls.length > 1 && (
              <div className="flex gap-3">
                {product.imageUrls.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 transition-colors ${
                      i === selectedImage ? 'border-sage-green' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <ProductImage src={url} alt={`${product.name} view ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </FadeIn>

        {/* Product Info */}
        <FadeIn direction="right" delay={100}>
          <div>
            {/* Seller */}
            {seller && (
              <Link
                href={`/seller/${seller.id}`}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-gray-400 hover:text-sage-green transition-colors"
              >
                {seller.storeName}
                {seller.isVerified && <Shield className="h-3 w-3 text-sage-green" />}
              </Link>
            )}

            <h1 className="text-2xl font-semibold text-forest-charcoal sm:text-3xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.round(Number(avgRating)) ? 'fill-muted-gold text-muted-gold' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{avgRating}</span>
              <span className="text-sm text-gray-400">
                ({product.reviewCount ?? reviews.length} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-forest-charcoal">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-md bg-sage-green/10 px-2 py-0.5 text-xs font-medium text-sage-green">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Short description */}
            <p className="mt-5 leading-relaxed text-gray-600">
              {product.description}
            </p>

            {/* Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.isOrganic && (
                <span className="flex items-center gap-1 rounded-full border border-sage-green/20 bg-sage-green/6 px-3 py-1 text-xs font-medium text-sage-green">
                  <Leaf className="h-3 w-3" /> Organic
                </span>
              )}
              {product.isCrueltyFree && (
                <span className="flex items-center gap-1 rounded-full border border-sage-green/20 bg-sage-green/6 px-3 py-1 text-xs font-medium text-sage-green">
                  <Heart className="h-3 w-3" /> Cruelty Free
                </span>
              )}
              {product.skinType.map((st) => (
                <span key={st} className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-500">
                  {st} skin
                </span>
              ))}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* Quantity */}
              <div className="flex items-center rounded-lg border border-gray-200">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-500 hover:text-forest-charcoal transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-12 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 text-gray-500 hover:text-forest-charcoal transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className={`btn-lift flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-300 ${
                  product.stock === 0
                    ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                    : added
                      ? 'bg-sage-green text-white'
                      : 'bg-forest-charcoal text-white hover:bg-forest-charcoal/90'
                }`}
              >
                {added ? (
                  <><Check className="h-4 w-4" /> Added to bag</>
                ) : product.stock === 0 ? (
                  'Sold out'
                ) : (
                  <><ShoppingBag className="h-4 w-4" /> Add to bag</>
                )}
              </button>

              {/* Wishlist */}
              <button
                onClick={() => setSaved(!saved)}
                className={`rounded-lg border p-3 transition-colors ${
                  saved ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'
                }`}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`h-5 w-5 ${saved ? 'fill-red-500' : ''}`} />
              </button>
            </div>

            {product.stock > 0 && product.stock <= 10 && (
              <p className="mt-3 text-xs text-amber-600">Only {product.stock} left in stock</p>
            )}

            {/* Trust signals */}
            <div className="mt-8 grid grid-cols-3 gap-4 rounded-lg border border-gray-100 p-4">
              <div className="text-center">
                <Truck className="mx-auto h-5 w-5 text-sage-green" />
                <p className="mt-1.5 text-xs font-medium text-gray-700">Free shipping</p>
                <p className="text-[10px] text-gray-400">Orders over $50</p>
              </div>
              <div className="text-center">
                <RotateCcw className="mx-auto h-5 w-5 text-sage-green" />
                <p className="mt-1.5 text-xs font-medium text-gray-700">Easy returns</p>
                <p className="text-[10px] text-gray-400">30-day policy</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto h-5 w-5 text-sage-green" />
                <p className="mt-1.5 text-xs font-medium text-gray-700">Authentic</p>
                <p className="text-[10px] text-gray-400">100% genuine</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <div className="flex gap-8 border-b border-gray-100">
          {(['description', 'ingredients', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-sage-green text-forest-charcoal'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
              {tab === 'reviews' && ` (${product.reviewCount ?? reviews.length})`}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === 'description' && (
            <FadeIn direction="none">
              <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-gray-600">
                <p>{product.description}</p>
                <p>
                  Suitable for {product.skinType.join(', ').toLowerCase()} skin types.
                  {product.concerns.length > 0 && (
                    <> Targets {product.concerns.join(', ').toLowerCase()}.</>
                  )}
                </p>
              </div>
            </FadeIn>
          )}

          {activeTab === 'ingredients' && (
            <FadeIn direction="none">
              <div className="max-w-2xl">
                <h3 className="mb-3 text-sm font-medium text-gray-900">Key ingredients</h3>
                <div className="space-y-3">
                  {product.mainIngredients.map((ingredient) => (
                    <div key={ingredient} className="flex items-start gap-3 rounded-lg border border-gray-100 p-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-sage-green" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{ingredient}</p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          Carefully selected for maximum efficacy
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          {activeTab === 'reviews' && (
            <FadeIn direction="none">
              <div className="max-w-2xl space-y-6">
                {reviews.length > 0 ? (
                  reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-50 pb-6 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-muted-gold text-muted-gold' : 'text-gray-200'}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-400">
                          {review.skinType} skin &middot;{' '}
                          {review.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400">No reviews yet. Be the first to review this product.</p>
                )}
              </div>
            </FadeIn>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <FadeIn>
            <h2 className="mb-8 text-xl font-semibold text-forest-charcoal">
              More from {seller?.storeName}
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/product/${p.id}`} className="group">
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-50">
                    <ProductImage
                      src={p.imageUrls[0] || `https://placehold.co/400x400/F5F7F2/9CAF88?text=${encodeURIComponent(p.name.split(' ').slice(0, 2).join('+'))}`}
                      alt={p.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-medium text-gray-900 group-hover:text-forest-charcoal line-clamp-1">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-gray-700">{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      )}
    </div>
  );
}
