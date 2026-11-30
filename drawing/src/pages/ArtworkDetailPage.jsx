import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Check, Heart, ShoppingBag, X } from 'lucide-react';
import ArtworkCard from '../components/ArtworkCard/ArtworkCard.jsx';
import { formatPrice, getArtwork, getCategory, getCategoryArtworks } from '../data/catalog.js';
import { useDrawing } from '../context/DrawingContext.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import './ArtworkDetailPage.css';

export default function ArtworkDetailPage() {
  const { category, id } = useParams();
  const { isFavorite, toggleFavorite, isInCart, addToCart } = useDrawing();
  const [notice, setNotice] = useState('');

  const artwork = getArtwork(category, id);
  const categoryInfo = getCategory(category);

  useEffect(() => {
    setNotice('');
  }, [category, id]);

  if (!artwork || !categoryInfo) return <NotFoundPage />;

  const favorite = isFavorite(artwork);
  const inCart = isInCart(artwork);

  const relatedArtworks = getCategoryArtworks(category)
    .filter((item) => item.id !== artwork.id)
    .slice(0, 4);

  function handleAddToCart() {
    addToCart(artwork);
    setNotice('Əsər səbətə əlavə olundu. Məlumat brauzerin yaddaşında saxlanılır.');
  }

  function handleFavorite() {
    toggleFavorite(artwork);
    setNotice(favorite ? 'Əsər bəyənilənlərdən çıxarıldı.' : 'Əsər bəyənilənlərə əlavə olundu.');
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        <nav className="detail-breadcrumb" aria-label="Səhifə yolu">
          <Link to="/">Ana səhifə</Link>
          <span>/</span>
          <Link to="/artworks">Bütün əsərlər</Link>
          <span>/</span>
          <Link to={`/artworks/${category}`}>{categoryInfo.name}</Link>
          <span>/</span>
          <strong>{artwork.title}</strong>
        </nav>

        <div className="detail-layout">
          <div className="detail-gallery">
            <div className="detail-image-box">
              <img src={artwork.image} alt={artwork.title} />
            </div>
            <p className="detail-image-caption">Əsərin vizual görüntüsü</p>
          </div>

          <div className="detail-info">
            <span className="detail-category">{categoryInfo.name}</span>
            <h1>{artwork.title}</h1>
            <span className="detail-divider" />

            <p className="detail-intro">{artwork.description}</p>

            <div className="detail-price-box">
              <span>Qiymət</span>
              <strong>{formatPrice(artwork.price)}</strong>
              <small>Göstərilən qiymət nümunə xarakterlidir.</small>
            </div>

            <div className="detail-actions">
              {inCart ? (
                <Link className="detail-cart-button" to="/cart" style={{ textDecoration: 'none' }}>
                  <ShoppingBag size={19} />
                  Səbətə keç
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <button type="button" className="detail-cart-button" onClick={handleAddToCart}>
                  <ShoppingBag size={19} />
                  Səbətə əlavə et
                  <ArrowRight size={18} />
                </button>
              )}

              <button
                type="button"
                className={`detail-favorite-button ${favorite ? 'active' : ''}`}
                aria-label={favorite ? 'Bəyənilənlərdən çıxar' : 'Bəyənilənlərə əlavə et'}
                aria-pressed={favorite}
                onClick={handleFavorite}
              >
                <Heart size={21} fill={favorite ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="detail-properties">
              <div>
                <span>Kateqoriya</span>
                <Link to={`/artworks/${category}`}>{categoryInfo.name}</Link>
              </div>
              <div>
                <span>Əsər</span>
                <strong>{artwork.title}</strong>
              </div>
              <div>
                <span>Valyuta</span>
                <strong>AZN (₼)</strong>
              </div>
            </div>

            <div className="detail-description">
              <h2>Əsər haqqında</h2>
              <p>{artwork.description}</p>
              <p>
                Bu əsər Drawing platformasının nümunə kolleksiyasında təqdim edilir.
                Əsərin mövzusu, rəng seçimi və kompozisiyası onun bədii xarakterini ön plana çıxarır.
              </p>
            </div>

            <Link to={`/artworks/${category}`} className="detail-back-link">
              <ArrowLeft size={17} />
              {categoryInfo.name} kolleksiyasına qayıt
            </Link>
          </div>
        </div>
      </div>

      <section className="detail-related">
        <div className="detail-container">
          <div className="detail-related-heading">
            <div>
              <span>DAHA ÇOX KƏŞF ET</span>
              <h2>Oxşar əsərlər</h2>
            </div>

            <Link to={`/artworks/${category}`}>
              Bütün əsərlərə bax <ArrowRight size={18} />
            </Link>
          </div>

          <div className="detail-related-grid">
            {relatedArtworks.map((item) => (
              <ArtworkCard key={`${item.category}-${item.id}`} artwork={item} />
            ))}
          </div>
        </div>
      </section>

      {notice && (
        <div className="detail-notice" role="status">
          <Check size={19} />
          <span>{notice}</span>
          <button type="button" aria-label="Bildirişi bağla" onClick={() => setNotice('')}>
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
