import type { Category, Product, Subcategory } from '../types.ts';

export type ContentFiles<T extends { id: string }> = Record<string, Omit<T, 'id'> & { id?: string }>;

type ProductContent = Omit<Product, 'images' | 'specifications' | 'subcategoryId'> & {
  images?: Product['images'];
  specifications?: Product['specifications'];
  subcategoryId?: string | null;
};

export interface CatalogContent {
  categories: ContentFiles<Category>;
  subcategories: ContentFiles<Subcategory>;
  products: ContentFiles<ProductContent>;
}

export function contentSlug(path: string) {
  return path.slice(path.lastIndexOf('/') + 1, -'.json'.length);
}

function entries<T extends { id: string }>(files: ContentFiles<T>) {
  return Object.entries(files).map(([path, record]) => ({ ...record, id: record.id ?? contentSlug(path) }));
}

export function createCatalog(content: CatalogContent) {
  const categories = entries<Category>(content.categories);
  const subcategories = entries<Subcategory>(content.subcategories);
  const products: Product[] = entries<ProductContent>(content.products).map(product => ({
    ...product,
    subcategoryId: product.subcategoryId || undefined,
    images: product.images ?? [],
    specifications: product.specifications ?? [],
  }));

  const categoriesById = new Map(categories.map(category => [category.id, category]));
  const subcategoriesById = new Map(subcategories.map(subcategory => [subcategory.id, subcategory]));
  const productsById = new Map(products.map(product => [product.id, product]));

  const subcategoriesByCategory = new Map<string, Subcategory[]>();
  for (const subcategory of subcategories) {
    const group = subcategoriesByCategory.get(subcategory.categoryId) ?? [];
    group.push(subcategory);
    subcategoriesByCategory.set(subcategory.categoryId, group);
  }

  return {
    categories,
    subcategories,
    products: [...products].sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller))),
    bestsellers: products.filter(product => product.isBestseller),
    categoryById: (id: string) => categoriesById.get(id),
    subcategoryById: (id: string) => subcategoriesById.get(id),
    productById: (id: string) => productsById.get(id),
    subcategoriesFor: (categoryId: string) => subcategoriesByCategory.get(categoryId) ?? [],
  };
}

type Catalog = ReturnType<typeof createCatalog>;

export function getCatalogSelection(catalog: Catalog, params: URLSearchParams) {
  const category = catalog.categoryById(params.get('category') ?? '');
  const subcategory = catalog.subcategoryById(params.get('subcategory') ?? '');
  return {
    category,
    subcategory: category && subcategory?.categoryId === category.id ? subcategory : undefined,
  };
}

export function filterProducts(catalog: Catalog, categoryId?: string, subcategoryId?: string) {
  return catalog.products.filter(product =>
    (!categoryId || product.categoryId === categoryId) &&
    (!subcategoryId || product.subcategoryId === subcategoryId)
  );
}

export function catalogParams(categoryId?: string, subcategoryId?: string) {
  const params = new URLSearchParams();
  if (categoryId) {
    params.set('category', categoryId);
    if (subcategoryId) params.set('subcategory', subcategoryId);
  }
  return params;
}

export function catalogUrl(categoryId: string, subcategoryId?: string) {
  return '/catalog?' + catalogParams(categoryId, subcategoryId);
}

export function productUrl(id: string) {
  return '/catalog/' + encodeURIComponent(id);
}
