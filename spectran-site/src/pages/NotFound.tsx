import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="px-4 py-16 text-center">
      <h1 className="mb-4 text-3xl font-bold text-gray-900">Страница не найдена</h1>
      <Link to="/" className="text-blue-700 hover:underline">На главную</Link>
    </div>
  );
}
