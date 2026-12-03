import { useEffect, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router';
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronLeft, ChevronRight, ChevronDown, Search, X, ZoomIn, ShoppingBag, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { api, imageUrl } from '../services/api.js';
import { useRemote } from '../services/useRemote.js';
import { artworkPath, formatPrice } from '../services/helpers.js';
import { Spinner, ApiFailure, Empty } from '../components/Shared.jsx';
import HeroSlider from '../components/HeroSlider/HeroSlider.jsx';
import ArtworkOrderModal from '../components/ArtworkOrderModal/ArtworkOrderModal.jsx';
import './MarketplacePages.css';

const translations = {
  az: {
    allArtworks: 'Bütün əsərlər',
    galleryDescription: 'Hər bir əsər fərqli bir hissin, düşüncənin və anın izini daşıyır.',
    viewArtwork: 'Əsərə bax',
    search: 'Əsər axtar...',
    searchButton: 'Axtar',
    clear: 'Təmizlə',
    newest: 'Ən yeni',
    oldest: 'Ən köhnə',
    priceAsc: 'Ucuzdan bahaya',
    priceDesc: 'Bahadan ucuza',
    sort: 'Sırala',
    allSaleStatuses: 'Hamısı',
    results: 'əsər',
    back: 'Əsərlərə qayıt',
    artworkInfo: 'Əsər haqqında',
    technique: 'Texnika',
    dimensions: 'Ölçü',
    year: 'Yaranma ili',
    saleStatus: 'Satış statusu',
    price: 'Qiymət',
    forSale: 'Satışdadır',
    notForSale: 'Satışda deyil',
    order: 'Sifariş et',
    related: 'Digər əsərlər',
    noArt: 'Hələ əsər əlavə edilməyib',
    noResults: 'Seçiminizə uyğun əsər tapılmadı',
    notFound: 'Əsər tapılmadı',
    prev: 'Əvvəlki',
    next: 'Növbəti',
    close: 'Bağla',
    zoom: 'Şəkli böyüt',
    imageUnavailable: 'Şəkil mövcud deyil'
  },
  en: {
    allArtworks: 'All artworks',
    galleryDescription: 'Every artwork captures a different emotion, thought and moment.',
    viewArtwork: 'View artwork',
    search: 'Search artworks...',
    searchButton: 'Search',
    clear: 'Clear',
    newest: 'Newest first',
    oldest: 'Oldest first',
    priceAsc: 'Price: low to high',
    priceDesc: 'Price: high to low',
    sort: 'Sort by',
    allSaleStatuses: 'All',
    results: 'artworks',
    back: 'Back to artworks',
    artworkInfo: 'About the artwork',
    technique: 'Technique',
    dimensions: 'Dimensions',
    year: 'Year created',
    saleStatus: 'Sale status',
    price: 'Price',
    forSale: 'For sale',
    notForSale: 'Not for sale',
    order: 'Order artwork',
    related: 'More artworks',
    noArt: 'No artworks have been added yet',
    noResults: 'No artworks match your selection',
    notFound: 'Artwork not found',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
    zoom: 'Enlarge image',
    imageUnavailable: 'Image unavailable'
  }
};

const emptySlides = [];
const sortOptions = ['newest', 'oldest', 'price-asc', 'price-desc'];
const saleOptions = ['ForSale', 'NotForSale'];

function useGalleryLanguage() {
  const { lang } = useLanguage();
  return { lang, text: translations[lang] || translations.az };
}

function ArtworkImage({ src, alt, className = '', loading = 'lazy' }) {
  const { text } = useGalleryLanguage();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`bs-image-placeholder ${className}`}>
        <ImageIcon size={35} strokeWidth={1.2}/>
        <span>{text.imageUnavailable}</span>
      </div>
    );
  }

  return (
    <img className={className} src={imageUrl(src)} alt={alt || ''}
      loading={loading} onError={() => setFailed(true)}/>
  );
}

function GalleryHeading({ eyebrow, title, description }) {
  return (
    <div className="bs-gallery-heading">
      {eyebrow && <span className="bs-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <span className="bs-heading-line"/>
      {description && <p>{description}</p>}
    </div>
  );
}

function SaleStatus({ value, text }) {
  if (!saleOptions.includes(value)) return <span>—</span>;

  return (
    <span className={`bs-sale-status ${value === 'ForSale' ? 'is-for-sale' : 'is-not-for-sale'}`}>
      <span className="bs-sale-dot" aria-hidden="true"/>
      {value === 'ForSale' ? text.forSale : text.notForSale}
    </span>
  );
}

function GalleryCard({ artwork }) {
  const { lang, text } = useGalleryLanguage();

  const src = artwork.imageUrl || artwork.coverImageUrl || artwork.primaryImageUrl || artwork.thumbnailUrl || artwork.imageUrls?.[0];
  const path = artworkPath(artwork);

  return (
    <article className="bs-art-card">
      <Link className="bs-art-image-link" to={path} aria-label={`${text.viewArtwork}: ${artwork.title}`}>
        <div className="bs-art-image">
          <ArtworkImage src={src} alt={artwork.title}/>

          {saleOptions.includes(artwork.saleStatus) && (
            <div className="bs-art-status">
              <SaleStatus value={artwork.saleStatus} text={text}/>
            </div>
          )}
        </div>
      </Link>

      <div className="bs-art-card-content">
        <Link className="bs-art-title" to={path}>
          <h3>{artwork.title}</h3>
        </Link>

        <div className="bs-art-meta">
          {artwork.technique && <span>{artwork.technique}</span>}
          {artwork.widthCm && artwork.heightCm && (
            <span>{artwork.widthCm} × {artwork.heightCm} cm</span>
          )}
        </div>

        <div className="bs-art-card-footer">
          <div className="bs-art-price">
            <span>{text.price}</span>
            <strong>{artwork.price == null ? '—' : formatPrice(artwork.price, lang)}</strong>
          </div>

          <Link className="bs-art-card-action" to={path} aria-label={`${text.viewArtwork}: ${artwork.title}`}>
            <ArrowUpRight size={21} strokeWidth={1.6}/>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function HomePage() {
  const { lang } = useLanguage();
  const sliders = useRemote(signal => api.sliders(lang, signal), [lang]);

  return (
    <>
      {sliders.loading ? (
        <div className="hero-fallback">
          <Spinner/>
        </div>
      ) : sliders.error ? (
        <ApiFailure error={sliders.error} retry={sliders.retry}/>
      ) : (
        <HeroSlider slides={sliders.data || emptySlides} lang={lang}/>
      )}
    </>
  );
}

export function ArtworkListPage() {
  const { lang, text } = useGalleryLanguage();
  const [params, setParams] = useSearchParams();

  const searchQuery = params.get('search') || '';
  const sort = sortOptions.includes(params.get('sort')) ? params.get('sort') : 'newest';
  const saleStatus = saleOptions.includes(params.get('saleStatus')) ? params.get('saleStatus') : '';
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const [search, setSearch] = useState(searchQuery);

  useEffect(() => {
    setSearch(searchQuery);
  }, [searchQuery]);

  const results = useRemote(
    signal => api.artworks({
      search: searchQuery || undefined,
      sort,
      saleStatus: saleStatus || undefined,
      page,
      pageSize: 12,
      lang
    }, signal),
    [lang, sort, saleStatus, page, searchQuery]
  );

  function change(key, value) {
    const next = new URLSearchParams(params);
    next.delete('category');

    if (value) next.set(key, String(value));
    else next.delete(key);

    if (key !== 'page') next.delete('page');

    setParams(next);
  }

  function handleSearch(event) {
    event.preventDefault();
    change('search', search.trim());
  }

  function clearSearch() {
    setSearch('');
    change('search', '');
  }

  return (
    <div className="bs-marketplace bs-list-page">
      <div className="bs-gallery-container">

        <div className="bs-list-heading">
          <h1>{text.allArtworks}</h1>
          <span className="bs-heading-line"/>
          <p>{text.galleryDescription}</p>
        </div>

        <div className="bs-gallery-toolbar">
          <div className="bs-result-count">
            <span>{results.data?.total ?? 0}</span> {text.results}
          </div>

          <div className="bs-gallery-filters">
            <form className="bs-gallery-search" onSubmit={handleSearch}>
              <Search size={19} strokeWidth={1.6}/>

              <input type="search" value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder={text.search} aria-label={text.search}/>

              {search && (
                <button type="button" onClick={clearSearch} aria-label={text.clear}>
                  <X size={16}/>
                </button>
              )}

              <button type="submit" className="bs-search-submit" aria-label={text.searchButton}>
                <ArrowRight size={19}/>
              </button>
            </form>

            <div className="bs-filter-select">
              <select className="bs-gallery-sort" value={saleStatus}
                onChange={event => change('saleStatus', event.target.value)} aria-label={text.saleStatus}>
                <option value="">{text.allSaleStatuses}</option>
                <option value="ForSale">{text.forSale}</option>
                <option value="NotForSale">{text.notForSale}</option>
              </select>
              <ChevronDown size={16} aria-hidden="true"/>
            </div>

            <div className="bs-filter-select">
              <select className="bs-gallery-sort" value={sort}
                onChange={event => change('sort', event.target.value)} aria-label={text.sort}>
                <option value="newest">{text.newest}</option>
                <option value="oldest">{text.oldest}</option>
                <option value="price-asc">{text.priceAsc}</option>
                <option value="price-desc">{text.priceDesc}</option>
              </select>
              <ChevronDown size={16} aria-hidden="true"/>
            </div>
          </div>
        </div>

        {results.loading ? (
          <Spinner/>
        ) : results.error ? (
          <ApiFailure error={results.error} retry={results.retry}/>
        ) : !results.data?.items?.length ? (
          <Empty title={searchQuery || saleStatus ? text.noResults : text.noArt}/>
        ) : (
          <>
            <div className="bs-art-grid">
              {results.data.items.map(item => <GalleryCard key={item.id} artwork={item}/>)}
            </div>

            {(results.data.totalPages || 1) > 1 && (
              <div className="bs-gallery-pagination">
                <button type="button" disabled={page <= 1} onClick={() => change('page', page - 1)}>
                  <ChevronLeft size={18}/>
                  {text.prev}
                </button>

                <div>
                  <strong>{page}</strong>
                  <span>/</span>
                  <span>{results.data.totalPages}</span>
                </div>

                <button type="button" disabled={page >= results.data.totalPages}
                  onClick={() => change('page', page + 1)}>
                  {text.next}
                  <ChevronRight size={18}/>
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export function ArtworkDetailPage() {
  const { id } = useParams();
  const { lang, text } = useGalleryLanguage();

  const [photo, setPhoto] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);

  const remote = useRemote(signal => api.artwork(id, lang, signal), [id, lang]);
  const related = useRemote(signal => api.artworks({ lang, page: 1, pageSize: 5, sort: 'newest' }, signal), [lang]);

  const item = remote.data;
  const urls = item?.imageUrls || [];
  const images = urls.length ? urls : item?.imageUrl ? [item.imageUrl] : [];
  const isForSale = item?.saleStatus === 'ForSale';

  useEffect(() => {
    setPhoto(0);
    setZoomOpen(false);
    setOrderOpen(false);
  }, [id]);

  useEffect(() => {
    if (!isForSale) setOrderOpen(false);
  }, [isForSale]);

  useEffect(() => {
    if (!zoomOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') setZoomOpen(false);

      if (event.key === 'ArrowRight' && images.length > 1)
        setPhoto(current => (current + 1) % images.length);

      if (event.key === 'ArrowLeft' && images.length > 1)
        setPhoto(current => (current - 1 + images.length) % images.length);
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomOpen, images.length]);

  function openOrderModal() {
    if (!item?.id || !isForSale) return;

    setZoomOpen(false);
    setOrderOpen(true);
  }

  function closeOrderModal() {
    setOrderOpen(false);
  }

  if (remote.loading) return <div className="bs-loading"><Spinner/></div>;

  if (remote.error) {
    return (
      <div className="bs-marketplace bs-detail-page">
        <div className="bs-gallery-container">
          {remote.error.status === 404 ? (
            <Empty title={text.notFound}/>
          ) : (
            <ApiFailure error={remote.error} retry={remote.retry}/>
          )}
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="bs-marketplace bs-detail-page">
        <div className="bs-gallery-container">
          <Empty title={text.notFound}/>
        </div>
      </div>
    );
  }

  const selectedImage = images[photo] || images[0];

  const facts = [
    [text.technique, item.technique || '—'],
    [text.dimensions, item.widthCm && item.heightCm ? `${item.widthCm} × ${item.heightCm} cm` : '—'],
    [text.year, item.yearCreated || '—'],
    [text.saleStatus, <SaleStatus value={item.saleStatus} text={text}/>]
  ];

  const relatedArtworks = (related.data?.items || []).filter(artwork => String(artwork.id) !== String(id)).slice(0, 4);

  return (
    <div className="bs-marketplace bs-detail-page">
      <div className="bs-gallery-container">

        <Link className="bs-back-link" to="/artworks">
          <ArrowLeft size={17}/>
          {text.back}
        </Link>

        <div className="bs-detail-grid">
          <div className="bs-detail-gallery">

            <div className="bs-detail-main-image">
              <ArtworkImage src={selectedImage} alt={item.title} className="bs-detail-main-photo" loading="eager"/>

              {selectedImage && (
                <button type="button" className="bs-image-zoom"
                  aria-label={text.zoom} onClick={() => setZoomOpen(true)}>
                  <ZoomIn size={23} strokeWidth={1.5}/>
                </button>
              )}
            </div>

            {images.length > 1 && (
              <div className="bs-detail-thumbnails">
                {images.map((url, imageIndex) => (
                  <button key={`${url}-${imageIndex}`} type="button"
                    className={photo === imageIndex ? 'active' : ''}
                    onClick={() => setPhoto(imageIndex)}
                    aria-label={`${text.zoom} ${imageIndex + 1}`}
                    aria-pressed={photo === imageIndex}>
                    <ArtworkImage src={url} alt={item.title}/>
                  </button>
                ))}
              </div>
            )}

          </div>

          <div className="bs-detail-content">
            <h1>{item.title}</h1>
            <span className="bs-heading-line"/>

            {item.description && <p className="bs-detail-description">{item.description}</p>}

            <div className="bs-detail-facts">
              <h2>{text.artworkInfo}</h2>

              {facts.map(([label, value]) => (
                <div className="bs-detail-fact" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}

              <div className="bs-detail-price">
                <span>{text.price}</span>
                <strong>{item.price == null ? '—' : formatPrice(item.price, lang)}</strong>
              </div>
            </div>

            {isForSale && (
              <div className="bs-detail-order-actions">
                <button type="button" className="bs-btn bs-btn-primary bs-detail-order-button"
                  onClick={openOrderModal} aria-haspopup="dialog" aria-expanded={orderOpen}>
                  <ShoppingBag size={21} strokeWidth={1.6} aria-hidden="true"/>
                  <span>{text.order}</span>
                  <ArrowUpRight size={19} strokeWidth={1.6} aria-hidden="true"/>
                </button>
              </div>
            )}
          </div>
        </div>

        {relatedArtworks.length > 0 && (
          <section className="bs-related-section">
            <GalleryHeading title={text.related}/>

            <div className="bs-art-grid">
              {relatedArtworks.map(artwork => <GalleryCard key={artwork.id} artwork={artwork}/>)}
            </div>
          </section>
        )}

      </div>

      {zoomOpen && selectedImage && (
        <div className="bs-lightbox" role="dialog" aria-modal="true"
          aria-label={item.title} onClick={() => setZoomOpen(false)}>

          <button type="button" className="bs-lightbox-close"
            onClick={() => setZoomOpen(false)} aria-label={text.close} autoFocus>
            <X size={28}/>
          </button>

          {images.length > 1 && (
            <button type="button" className="bs-lightbox-arrow bs-lightbox-prev"
              aria-label={text.prev}
              onClick={event => {
                event.stopPropagation();
                setPhoto(current => (current - 1 + images.length) % images.length);
              }}>
              <ChevronLeft size={30}/>
            </button>
          )}

          <div className="bs-lightbox-image" onClick={event => event.stopPropagation()}>
            <ArtworkImage src={selectedImage} alt={item.title} loading="eager"/>
          </div>

          {images.length > 1 && (
            <button type="button" className="bs-lightbox-arrow bs-lightbox-next"
              aria-label={text.next}
              onClick={event => {
                event.stopPropagation();
                setPhoto(current => (current + 1) % images.length);
              }}>
              <ChevronRight size={30}/>
            </button>
          )}

          <div className="bs-lightbox-counter">
            {photo + 1} / {images.length}
          </div>
        </div>
      )}

      {orderOpen && isForSale && (
        <ArtworkOrderModal key={item.id} artwork={item} onClose={closeOrderModal}/>
      )}

    </div>
  );
}

export function FavoritesPage() {
  return <Navigate to="/artworks" replace/>;
}