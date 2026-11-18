
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { formatPrice } from '../../data/catalog.js';
import './ArtworkCard.css';
export default function ArtworkCard({ artwork }) {
  return (
    <Link className="catalog-art-card" to={artwork.url} aria-label={`${artwork.title} — detallara bax`}>
      <div className="catalog-art-image-wrap">
        <img src={artwork.image} alt={artwork.title} loading="lazy" decoding="async" />
        <span className="catalog-art-view">
          <ArrowUpRight size={20} strokeWidth={1.8} />
        </span>
      </div>

      <div className="catalog-art-content">
        <span className="catalog-art-category">{artwork.categoryName}</span>
        <h3>{artwork.title}</h3>
        <p>{artwork.description}</p>

        <div className="catalog-art-price">
          <span>Qiymət</span>
          <strong>{formatPrice(artwork.price)}</strong>
        </div>
      </div>
    </Link>
  );
}
