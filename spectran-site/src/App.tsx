import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Contacts } from './pages/Contacts';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';

const ProductPage = lazy(() => import('./pages/ProductPage'));

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route
            path="/catalog/:id"
            element={
              <Suspense fallback={<p role="status" className="px-4 py-12 text-center">Загрузка товара…</p>}>
                <ProductPage />
              </Suspense>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
