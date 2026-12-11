import { readFileSync, readdirSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { z } from 'zod';
import { contentSlug, createCatalog } from '../src/lib/catalogModel.ts';

const slug = z.string().regex(/^[\p{L}\p{M}\p{N}_-]+$/u, 'Use letters, numbers, underscores or hyphens');
const text = z.string().trim().min(1);
const record = z.object({ id: slug.optional(), name: text });
const category = record.extend({ description: z.string().optional() });
const subcategory = record.extend({ categoryId: slug });
const product = subcategory.extend({
  subcategoryId: z.union([slug, z.literal(''), z.null()]).optional(),
  shortDescription: text,
  fullDescription: text,
  images: z.array(text).optional(),
  specifications: z.array(z.object({ name: text, value: text })).optional(),
  isBestseller: z.boolean().optional(),
});

const collections = { categories: category, subcategories: subcategory, products: product };
const appRoot = new URL('../', import.meta.url);

function loadCollection(name, schema, errors) {
  const directory = new URL('src/content/' + name + '/', appRoot);
  const files = {};
  for (const file of readdirSync(directory)) {
    if (!file.endsWith('.json')) continue;

    const path = name + '/' + file;
    try {
      const record = schema.parse(JSON.parse(readFileSync(new URL(encodeURIComponent(file), directory), 'utf8')));
      const id = slug.parse(contentSlug(file));
      if (record.id && record.id !== id) {
        errors.push(path + ' — поле id должно совпадать с именем файла.');
      }
      files[path] = record;
    } catch (error) {
      errors.push(path + ' — ' + error.message);
    }
  }
  return files;
}

function isImageAvailable(src) {
  try {
    const url = new URL(src, 'https://spectran.invalid');
    if (!src.startsWith('/')) return url.protocol === 'https:' && src.startsWith('https://');
    if (url.origin !== 'https://spectran.invalid' || !url.pathname.startsWith('/images/')) return false;
    return statSync(new URL('public' + url.pathname, appRoot), { throwIfNoEntry: false })?.isFile() ?? false;
  } catch {
    return false;
  }
}

export function checkContent() {
  const errors = [];
  const content = Object.fromEntries(
    Object.entries(collections).map(([name, schema]) => [name, loadCollection(name, schema, errors)])
  );
  const catalog = createCatalog(content);

  for (const sub of catalog.subcategories) {
    if (!catalog.categoryById(sub.categoryId)) {
      errors.push('subcategories/' + sub.id + '.json — категория ' + sub.categoryId + ' отсутствует.');
    }
  }
  for (const product of catalog.products) {
    const path = 'products/' + product.id + '.json';
    if (!catalog.categoryById(product.categoryId)) {
      errors.push(path + ' — категория ' + product.categoryId + ' отсутствует.');
    }
    if (product.subcategoryId && catalog.subcategoryById(product.subcategoryId)?.categoryId !== product.categoryId) {
      errors.push(path + ' — подкатегория ' + product.subcategoryId + ' не входит в категорию ' + product.categoryId + '.');
    }
    for (const image of product.images) {
      if (!isImageAvailable(image)) errors.push(path + ' — проверьте путь к изображению ' + image + '.');
    }
  }
  return { errors, catalog };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, catalog } = checkContent();
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Каталог проверен (' + catalog.products.length + ' товаров, ' +
      catalog.categories.length + ' категорий, ' + catalog.subcategories.length + ' подкатегорий).');
  }
}
