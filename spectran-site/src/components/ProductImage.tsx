import { useState } from 'react';

interface ProductImageProps {
  src?: string;
  alt: string;
  className: string;
  eager?: boolean;
}

export function ProductImage(props: ProductImageProps) {
  return <ImageWithFallback key={props.src} {...props} />;
}

function ImageWithFallback({ src, alt, className, eager = false }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center text-sm text-gray-500">
        Нет изображения
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
