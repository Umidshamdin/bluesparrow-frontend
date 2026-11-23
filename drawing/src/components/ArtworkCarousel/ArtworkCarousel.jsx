import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { formatPrice, getArtworkPath } from '../../data/catalog.js';
import './ArtworkCarousel.css';

const AUTO_SLIDE_INTERVAL = 3000;

const sectionCategories = {
  portret: 'portrait',
  menzere: 'landscape',
  naturmort: 'still-life',
};

export default function ArtworkCarousel({ id, title, subtitle, description, artworks, variant = 'light' }) {
  const carouselRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    isStart: true,
    isEnd: false,
    first: 1,
    last: 4,
  });

  const updateScrollState = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel || !artworks.length) return;

    const firstCard = carousel.querySelector('.artwork-card');
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const visibleCount = Math.max(1, Math.round((carousel.clientWidth + gap) / step));
    const firstIndex = Math.max(0, Math.round(carousel.scrollLeft / step));
    const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);

    setScrollState({
      isStart: carousel.scrollLeft <= 2,
      isEnd: carousel.scrollLeft >= maxScroll - 2,
      first: Math.min(firstIndex + 1, artworks.length),
      last: Math.min(firstIndex + visibleCount, artworks.length),
    });
  }, [artworks.length]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(carousel);
    updateScrollState();

    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollCarousel = useCallback((direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector('.artwork-card');
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduceMotion ? 'instant' : 'smooth';

    if (direction > 0 && carousel.scrollLeft >= maxScroll - 2) {
      carousel.scrollTo({ left: 0, behavior });
      return;
    }

    if (direction < 0 && carousel.scrollLeft <= 2) {
      carousel.scrollTo({ left: maxScroll, behavior });
      return;
    }

    carousel.scrollBy({ left: direction * step, behavior });
  }, []);

  useEffect(() => {
    if (artworks.length <= 1) return;

    const timer = window.setInterval(() => scrollCarousel(1), AUTO_SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [artworks.length, scrollCarousel]);

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollCarousel(1);
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollCarousel(-1);
    }
  }

  const categorySlug = sectionCategories[id];

  return (
    <section id={id} className={`artwork-section artwork-section--${variant}`} aria-labelledby={`${id}-title`}>
      <div className="artwork-container">
        <div className="artwork-section-header">
          <div className="artwork-heading">
            <div className="artwork-eyebrow">
              <span className="artwork-eyebrow-line" />
              <span>{subtitle}</span>
            </div>

            <h2 id={`${id}-title`} className="artwork-section-title">{title}</h2>
            <p className="artwork-section-description">{description}</p>
          </div>

          <div className="artwork-carousel-actions">
            <span className="artwork-counter">
              {String(scrollState.first).padStart(2, '0')}–{String(scrollState.last).padStart(2, '0')}
              <span> / {String(artworks.length).padStart(2, '0')}</span>
            </span>

            <button
              type="button"
              className="artwork-arrow"
              aria-label={`${title}: əvvəlki əsər`}
              onClick={() => scrollCarousel(-1)}
            >
              <ArrowLeft size={20} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              className="artwork-arrow"
              aria-label={`${title}: növbəti əsər`}
              onClick={() => scrollCarousel(1)}
            >
              <ArrowRight size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="artwork-carousel-track"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${title} əsərləri`}
          tabIndex={0}
          onScroll={updateScrollState}
          onKeyDown={handleKeyDown}
        >
          {artworks.map((artwork, index) => (
            <Link
              className="artwork-card"
              key={artwork.id}
              to={getArtworkPath(categorySlug, artwork.id)}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="artwork-image-wrapper">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="artwork-image"
                  loading={index < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>

              <div className="artwork-card-content">
                <h3 className="artwork-card-title">{artwork.title}</h3>
                <p className="artwork-card-description">{artwork.description}</p>

                <div className="artwork-card-price">
                  <span className="artwork-price-label">Qiymət</span>
                  <span className="artwork-price-value">{formatPrice(artwork.price)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="artwork-carousel-footer">
          <div className="artwork-carousel-progress">
            <span style={{ width: `${(scrollState.last / artworks.length) * 100}%` }} />
          </div>
          <Link
            to={`/artworks/${categorySlug}`}
            className="artwork-total"
            style={{ textDecoration: 'none' }}
          >
            Bütün {artworks.length} əsərə bax <ArrowRight size={13} style={{ verticalAlign: 'middle' }} />
          </Link>
        </div>
      </div>
    </section>
  );
}
