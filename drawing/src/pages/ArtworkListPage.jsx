import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import ArtworkCard from '../components/ArtworkCard/ArtworkCard.jsx';
import { artworks, categories, getCategory } from '../data/catalog.js';
import NotFoundPage from './NotFoundPage.jsx';
import './ArtworkListPage.css';

export default function ArtworkListPage() {
  const { category: categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const category = categorySlug ? getCategory(categorySlug) : null;

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [sort, setSort] = useState('default');

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const filteredArtworks = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase('az');

    const results = artworks.filter((artwork) => {
      const matchesCategory = !categorySlug || artwork.category === categorySlug;
      const text = `${artwork.title} ${artwork.description} ${artwork.categoryName}`.toLocaleLowerCase('az');
      return matchesCategory && (!keyword || text.includes(keyword));
    });

    if (sort === 'price-asc') results.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') results.sort((a, b) => b.price - a.price);
    if (sort === 'title') results.sort((a, b) => a.title.localeCompare(b.title, 'az'));

    return results;
  }, [categorySlug, search, sort]);

  if (categorySlug && !category) return <NotFoundPage />;

  return (
    <div className="catalog-page">
      <section className="catalog-results">
        <div className="catalog-container">
          <div className="catalog-category-tabs" aria-label="Əsər kateqoriyaları">
            <Link to="/artworks" className={!categorySlug ? 'active' : ''}>Hamısı</Link>
            {categories.map((item) => (
              <Link
                key={item.slug}
                to={`/artworks/${item.slug}`}
                className={categorySlug === item.slug ? 'active' : ''}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="catalog-toolbar">
            <div className="catalog-toolbar-heading">
              <h2>{category ? `${category.name} kolleksiyası` : 'Bütün əsərlər'}</h2>
              <span>{filteredArtworks.length} nəticə</span>
            </div>

            <div className="catalog-toolbar-controls">
              <div className="catalog-search">
                <Search size={18} />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Əsər axtar..."
                  aria-label="Əsər axtar"
                />
                {search && (
                  <button type="button" aria-label="Axtarışı təmizlə" onClick={() => setSearch('')}>
                    <X size={17} />
                  </button>
                )}
              </div>

              <div className="catalog-sort">
                <SlidersHorizontal size={17} />
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Əsərləri sırala">
                  <option value="default">Standart sıralama</option>
                  <option value="price-asc">Ən ucuzdan bahaya</option>
                  <option value="price-desc">Ən bahadan ucuza</option>
                  <option value="title">Ada görə A–Z</option>
                </select>
              </div>
            </div>
          </div>

          {filteredArtworks.length > 0 ? (
            <div className="catalog-grid">
              {filteredArtworks.map((artwork) => (
                <ArtworkCard key={`${artwork.category}-${artwork.id}`} artwork={artwork} />
              ))}
            </div>
          ) : (
            <div className="catalog-empty">
              <Search size={35} strokeWidth={1.4} />
              <h3>Əsər tapılmadı</h3>
              <p>Axtarış sözünü dəyişdirin və ya başqa kateqoriya seçin.</p>
              <button type="button" onClick={() => {
                setSearch('');
                setSort('default');
                navigate('/artworks');
              }}>
                Bütün əsərlərə bax
              </button>
            </div>
          )}

          <div className="catalog-results-bottom">
            <span>Cəmi {filteredArtworks.length} əsər göstərilir</span>
            <Link to="/">Ana səhifəyə qayıt <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
