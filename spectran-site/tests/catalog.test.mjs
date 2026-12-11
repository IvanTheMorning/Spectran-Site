import assert from 'node:assert/strict';
import test from 'node:test';
import { checkContent } from '../scripts/check-content.mjs';
import {
  createCatalog, catalogParams, catalogUrl, filterProducts, getCatalogSelection, productUrl,
} from '../src/lib/catalogModel.ts';

const product = { name: 'Товар', categoryId: 'платы', shortDescription: 'Кратко', fullDescription: 'Описание' };
const content = {
  categories: { 'платы.json': { name: 'Платы' }, 'legacy.json': { name: 'Прочее', id: 'legacy' } },
  subcategories: {
    'аналоговые.json': { name: 'Аналоговые', categoryId: 'платы' },
    'прочее.json': { name: 'Прочее', categoryId: 'legacy' },
  },
  products: {
    'новый-товар.json': { ...product, subcategoryId: null },
    '2.json': { ...product, id: '2', subcategoryId: 'аналоговые', isBestseller: true },
  },
};

test('loads legacy and CMS records without changing the source records', () => {
  const catalog = createCatalog(content);
  const entry = catalog.productById('новый-товар');
  assert.equal(entry.name, product.name);
  assert.deepEqual(entry.images, []);
  assert.deepEqual(entry.specifications, []);
  assert.equal(entry.subcategoryId, undefined);
  assert.equal(content.products['новый-товар.json'].id, undefined);
  assert.equal(content.products['новый-товар.json'].subcategoryId, null);
  assert.deepEqual(filterProducts(catalog).map(item => item.id), ['2', 'новый-товар']);
  assert.deepEqual(catalog.bestsellers.map(item => item.id), ['2']);
});

test('keeps filters consistent with stored relationships and ignores stale query values', () => {
  const catalog = createCatalog(content);
  const { category, subcategory } = getCatalogSelection(catalog, catalogParams('платы', 'аналоговые'));
  assert.equal(category.id, 'платы');
  assert.equal(subcategory.id, 'аналоговые');
  assert.deepEqual(filterProducts(catalog, category.id, subcategory.id).map(item => item.id), ['2']);
  assert.equal(getCatalogSelection(catalog, catalogParams(category.id, 'прочее')).subcategory, undefined);
  assert.equal(getCatalogSelection(catalog, catalogParams('удалена')).category, undefined);
  assert.equal(getCatalogSelection(catalog, new URLSearchParams('category=all&subcategory=all')).category, undefined);
  assert.deepEqual(catalog.subcategoriesFor(category.id), [subcategory]);
});

test('round-trips Cyrillic slugs in links', () => {
  assert.equal(decodeURIComponent(productUrl('новый-товар')), '/catalog/новый-товар');
  const url = new URL(catalogUrl('платы', 'аналоговые'), 'http://localhost');
  assert.equal(url.searchParams.get('category'), 'платы');
  assert.equal(url.searchParams.get('subcategory'), 'аналоговые');
});

test('repository catalog satisfies the content schema and all references resolve', () => {
  assert.deepEqual(checkContent().errors, []);
});
