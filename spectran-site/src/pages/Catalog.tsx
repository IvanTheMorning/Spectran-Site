import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { catalog } from '../lib/catalog';
import { catalogParams, filterProducts, getCatalogSelection } from '../lib/catalogModel';

export function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { category, subcategory } = getCatalogSelection(catalog, searchParams);
  const subcategories = category ? catalog.subcategoriesFor(category.id) : [];
  const products = filterProducts(catalog, category?.id, subcategory?.id);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Каталог продукции</h1>
      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full shrink-0 md:w-64" aria-labelledby="catalog-categories">
          <h2 id="catalog-categories" className="mb-4 text-lg font-semibold">Категории</h2>
          <div className="space-y-2">
            <FilterButton selected={!category} onClick={() => setSearchParams(catalogParams())}>
              Все товары
            </FilterButton>
            {catalog.categories.map(item => (
              <div key={item.id}>
                <FilterButton
                  selected={category?.id === item.id}
                  onClick={() => setSearchParams(catalogParams(item.id))}
                >
                  {item.name}
                </FilterButton>
                {category?.id === item.id && subcategories.length > 0 && (
                  <div className="ml-4 mt-2 space-y-1 border-l-2 border-gray-100 pl-2">
                    <FilterButton selected={!subcategory} onClick={() => setSearchParams(catalogParams(item.id))}>
                      Все подкатегории
                    </FilterButton>
                    {subcategories.map(sub => (
                      <FilterButton
                        key={sub.id}
                        selected={sub.id === subcategory?.id}
                        onClick={() => setSearchParams(catalogParams(item.id, sub.id))}
                      >
                        {sub.name}
                      </FilterButton>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {products.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
              {products.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <p className="rounded-xl border border-gray-100 bg-white px-4 py-12 text-center text-gray-600">
              {category ? 'В этой категории пока нет товаров.' : 'В каталоге пока нет товаров.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterButton({ selected, onClick, children }: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const colors = selected ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100';
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={'w-full rounded-lg px-4 py-2 text-left text-sm transition-colors ' + colors}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
