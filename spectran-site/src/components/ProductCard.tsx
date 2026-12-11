import { Info, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productUrl } from '../lib/catalogModel';
import type { Product } from '../types';
import { ProductCategories } from './ProductCategories';
import { ProductImage } from './ProductImage';
import { ProductSpecs } from './ProductSpecs';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const url = productUrl(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-video shrink-0 overflow-hidden bg-gray-100">
        <ProductImage
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
        {product.isBestseller && (
          <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-yellow-900">
            <Star aria-hidden="true" className="h-3 w-3 fill-current" />
            ХИТ
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <ProductCategories product={product} />
        <h3 className="text-lg font-bold text-gray-900">
          <Link to={url} className="hover:text-blue-700">{product.name}</Link>
        </h3>
        <p className="line-clamp-2 text-sm text-gray-600">{product.shortDescription}</p>
        {!compact && (
          <>
            {product.specifications.length > 0 && (
              <div className="pb-2 text-xs">
                <ProductSpecs specs={product.specifications.slice(0, 3)} />
              </div>
            )}
            <Link
              to={url}
              aria-label={'Подробнее о товаре «' + product.name + '»'}
              className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Info aria-hidden="true" className="h-4 w-4" />
              Подробнее
            </Link>
          </>
        )}
      </div>
    </article>
  );
}
