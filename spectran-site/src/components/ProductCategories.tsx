import { Link } from 'react-router-dom';
import { catalog } from '../lib/catalog';
import { catalogUrl } from '../lib/catalogModel';
import type { Product } from '../types';

export function ProductCategories({ product }: { product: Product }) {
  const category = catalog.categoryById(product.categoryId);
  const subcategory = product.subcategoryId ? catalog.subcategoryById(product.subcategoryId) : undefined;

  if (!category) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <Link
        to={catalogUrl(category.id)}
        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
      >
        {category.name}
      </Link>
      {subcategory && subcategory.categoryId === category.id && (
        <Link
          to={catalogUrl(category.id, subcategory.id)}
          className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200"
        >
          {subcategory.name}
        </Link>
      )}
    </div>
  );
}
