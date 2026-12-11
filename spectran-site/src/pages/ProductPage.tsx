import { useState } from 'react';
import { ArrowLeft, Cpu } from 'lucide-react';
import Markdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import { ProductCategories } from '../components/ProductCategories';
import { ProductImage } from '../components/ProductImage';
import { ProductSpecs } from '../components/ProductSpecs';
import { catalog } from '../lib/catalog';
import type { Product } from '../types';

export default function ProductPage() {
  const { id } = useParams();
  const product = id ? catalog.productById(id) : undefined;

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-12 text-center">
        <h1 className="mb-4 text-2xl font-bold text-gray-900">Товар не найден</h1>
        <Link to="/catalog" className="text-blue-700 hover:underline">Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/catalog" className="mb-8 inline-flex items-center gap-2 text-gray-600 hover:text-blue-700">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Назад в каталог
      </Link>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <ProductGallery key={product.id} product={product} />
        <div className="min-w-0 space-y-6">
          <ProductCategories product={product} />
          <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-xl leading-relaxed text-gray-600">{product.shortDescription}</p>
          {product.specifications.length > 0 && (
            <section className="rounded-xl bg-gray-50 p-6">
              <h2 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                <Cpu aria-hidden="true" className="h-5 w-5 text-blue-600" />
                Технические характеристики
              </h2>
              <ProductSpecs specs={product.specifications} />
            </section>
          )}
          <section>
            <h2 className="mb-2 font-semibold text-gray-900">Описание</h2>
            <div className="product-description leading-relaxed text-gray-600">
              <Markdown skipHtml>{product.fullDescription}</Markdown>
            </div>
          </section>
          <Link
            to="/contacts"
            className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Контакты для запроса КП
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProductGallery({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="min-w-0 space-y-4">
      <div className="aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
        <ProductImage
          src={product.images[selectedImage]}
          alt={product.name}
          className="h-full w-full object-contain"
          eager
        />
      </div>
      {product.images.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Изображения товара">
          {product.images.map((image, index) => (
            <button
              key={index}
              type="button"
              aria-label={'Изображение ' + (index + 1)}
              aria-pressed={selectedImage === index}
              onClick={() => setSelectedImage(index)}
              className={'h-16 w-24 overflow-hidden rounded-md border-2 bg-gray-100 ' +
                (selectedImage === index ? 'border-blue-600' : 'border-transparent')}
            >
              <ProductImage src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
