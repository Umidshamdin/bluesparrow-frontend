import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, CheckCircle2, XCircle, RefreshCw, Database, Server } from 'lucide-react';
import { publicApi } from '../services/publicApi.js';
import { API_BASE_URL } from '../services/apiClient.js';
import './ApiConnectionPage.css';

const endpoints = [
  {
    name: 'Backend və PostgreSQL',
    path: '/health',
    request: (signal) => publicApi.health(signal),
  },
  {
    name: 'Kateqoriyalar',
    path: '/api/public/categories?lang=az',
    request: (signal) => publicApi.getCategories('az', signal),
  },
  {
    name: 'Sliderlər',
    path: '/api/public/sliders?lang=az',
    request: (signal) => publicApi.getSliders('az', signal),
  },
  {
    name: 'Carousellər',
    path: '/api/public/carousels?lang=az',
    request: (signal) => publicApi.getCarousels('az', signal),
  },
];

export default function ApiConnectionPage() {
  const [results, setResults] = useState(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function checkConnections() {
      setResults(null);

      const responses = await Promise.all(
        endpoints.map(async (endpoint) => {
          try {
            const data = await endpoint.request(controller.signal);

            return {
              name: endpoint.name,
              path: endpoint.path,
              success: true,
              count: Array.isArray(data) ? data.length : null,
              data,
              error: null,
            };
          } catch (error) {
            return {
              name: endpoint.name,
              path: endpoint.path,
              success: false,
              count: null,
              data: null,
              error: error.message,
            };
          }
        })
      );

      if (!controller.signal.aborted) {
        setResults(responses);
      }
    }

    checkConnections();

    return () => controller.abort();
  }, [reload]);

  const successCount = results?.filter((item) => item.success).length ?? 0;
  const categories = results?.find((item) => item.path.includes('/categories'))?.data;

  return (
    <div className="api-test-page">
      <div className="api-test-container">
        <Link className="api-test-back" to="/">
          <ArrowLeft size={17} />
          Ana səhifəyə qayıt
        </Link>

        <div className="api-test-heading">
          <span>DRAWING API INTEGRATION</span>
          <h1>Backend bağlantısı</h1>
          <p>React frontend və ASP.NET Core API arasında bağlantını yoxlayırıq.</p>
        </div>

        <div className="api-test-info">
          <div>
            <Server size={21} />
            <span>Backend</span>
            <strong>{API_BASE_URL}</strong>
          </div>
          <div>
            <Database size={21} />
            <span>Uğurlu yoxlama</span>
            <strong>{results ? `${successCount} / ${endpoints.length}` : 'Yoxlanılır...'}</strong>
          </div>
        </div>

        <div className="api-test-toolbar">
          <h2>API endpointləri</h2>
          <button type="button" onClick={() => setReload((value) => value + 1)}>
            <RefreshCw size={17} />
            Yenidən yoxla
          </button>
        </div>

        <div className="api-test-list">
          {!results ? (
            <div className="api-test-loading">Backend bağlantısı yoxlanılır...</div>
          ) : (
            results.map((item) => (
              <div className="api-test-item" key={item.path}>
                <div className="api-test-item-info">
                  {item.success ? (
                    <CheckCircle2 size={23} color="#27865C" />
                  ) : (
                    <XCircle size={23} color="#C25348" />
                  )}

                  <div>
                    <strong>{item.name}</strong>
                    <code>{item.path}</code>
                    {!item.success && <p className="api-test-error">{item.error}</p>}
                  </div>
                </div>

                <span className={`api-test-status ${item.success ? 'success' : 'error'}`}>
                  {item.success
                    ? item.count !== null
                      ? `${item.count} qeyd`
                      : item.data?.status || 'İşləyir'
                    : 'Xəta'}
                </span>
              </div>
            ))
          )}
        </div>

        {Array.isArray(categories) && categories.length > 0 && (
          <section className="api-test-categories">
            <h2>PostgreSQL-dən gələn kateqoriyalar</h2>

            <div>
              {categories.map((category) => (
                <article key={category.id}>
                  <span>{category.name}</span>
                  <small>{category.slug}</small>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}