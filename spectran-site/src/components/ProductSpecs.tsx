import type { ProductSpecification } from '../types';

export function ProductSpecs({ specs }: { specs: ProductSpecification[] }) {
  return (
    <dl className="space-y-2">
      {specs.map(({ name, value }, index) => (
        <div key={index} className="flex justify-between gap-4 border-b border-gray-200 pb-2 last:border-0">
          <dt className="text-gray-600">{name}</dt>
          <dd className="text-right font-medium text-gray-900">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
