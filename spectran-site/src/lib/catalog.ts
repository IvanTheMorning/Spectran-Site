import { createCatalog } from './catalogModel';
import type { CatalogContent } from './catalogModel';

export const catalog = createCatalog({
  categories: import.meta.glob<CatalogContent['categories'][string]>('../content/categories/*.json', {
    eager: true,
    import: 'default',
  }),
  subcategories: import.meta.glob<CatalogContent['subcategories'][string]>('../content/subcategories/*.json', {
    eager: true,
    import: 'default',
  }),
  products: import.meta.glob<CatalogContent['products'][string]>('../content/products/*.json', {
    eager: true,
    import: 'default',
  }),
});
