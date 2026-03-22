import { getFeaturedProducts } from '../../lib/data/mockData';
import { getSellerById } from '../../lib/data/mockData';
import Link from 'next/link';
import ProductImage from '../ui/ProductImage';
import FadeIn from '../ui/FadeIn';
import { ArrowRight, Star, Leaf } from 'lucide-react';
import { formatPrice } from '../../lib/constants';

export default function FeaturedProductsShowcase() {
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  return (
    <section className="relative bg-white dark:bg-zinc-900 py-24">
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-2"
        style={{ backgroundImage: 'url(/images/backgrounds/botanical-light.png)', backgroundSize: '700px', backgroundRepeat: 'repeat' }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <FadeIn className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-sage-green">
              Curated selection
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-forest-charcoal sm:text-4xl">
              Featured <em className="not-italic text-sage-green">skincare</em> finds
            </h2>
          </div>
          <Link
            href="/marketplace"
            className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-sage-green transition-colors hover:text-sage-dark"
          >
            View all products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>

        {/* Product grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, i) => {
            const seller = getSellerById(product.sellerId);
            return (
              <FadeIn key={product.id} delay={80 + i * 120} duration={650} scale={0.96}>
                <Link
                  href={`/product/${product.id}`}
                   className="card-lift group block overflow-hidden rounded-lg border border-gray-200 bg-white dark:bg-zinc-900 transition-shadow duration-500 hover:shadow-xl hover:shadow-gray-200/60"
                >
                  {/* Image with hover overlay */}
                  <div className="img-hover-overlay relative aspect-4/5 overflow-hidden bg-cream-white">
                    <ProductImage
                      src={
                        product.imageUrls[0] ||
                        'https://placehold.co/600x600/F5F7F2/9CAF88?text=No+Image'
                      }
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {product.isOrganic && (
                       <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white dark:bg-zinc-900/90 px-2 py-0.5 backdrop-blur-sm">
                        <Leaf className="h-3 w-3 text-sage-green" />
                        <span className="text-[10px] font-medium text-sage-green">Organic</span>
                      </div>
                    )}
                    {/* Quick view hint on hover */}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-4 translate-y-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                       <span className="rounded-full bg-white dark:bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-forest-charcoal backdrop-blur-sm shadow-sm">
                        Quick view
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="mb-0.5 text-[11px] font-medium uppercase tracking-wider text-sage-green">
                      {seller?.storeName || product.category}
                    </p>
                    <h3 className="mb-2 line-clamp-1 text-sm font-medium text-forest-charcoal">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-forest-charcoal">
                        {formatPrice(product.price)}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Star className="h-3 w-3 fill-current text-muted-gold" />
                        {product.rating ?? 'N/A'}
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}