import { Link } from 'react-router';
import { ArrowRight, Heart, ShoppingBag, RefreshCw, ImageOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useCollection } from '../context/CollectionContext.jsx';
import { artworkPath, firstPhoto, formatPrice, errText } from '../services/helpers.js';
import { imageUrl } from '../services/api.js';

export function Spinner() {
  const { t } = useLanguage();

  return (
    <div className="status-view">
      <span className="spinner"/>
      {t('loading')}
    </div>
  );
}

export function ApiFailure({ error, retry }) {
  const { t } = useLanguage();

  return (
    <div className="status-view">
      <p>{errText(error, t)}</p>
      {retry && (
        <button type="button" className="btn btn-outline" onClick={retry}>
          <RefreshCw size={16}/>
          {t('retry')}
        </button>
      )}
    </div>
  );
}

export function Empty({ title, subtitle }) {
  const { t } = useLanguage();

  return (
    <div className="status-view">
      <ImageOff size={36} color="#c77758"/>
      <h3>{title || t('noArt')}</h3>
      <p>{subtitle || t('noArtText')}</p>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, note, to }) {
  const { t } = useLanguage();

  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>

      {to && (
        <Link className="text-link" to={to}>
          {t('viewAll')}
          <ArrowRight size={17}/>
        </Link>
      )}
    </div>
  );
}

export function ArtCard({ artwork }) {
  const { lang, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useCollection();

  const favorited = isFavorite(artwork.id);
  const isNotForSale = artwork.saleStatus === 'NotForSale';
  const notForSaleText = lang === 'en' ? 'Not for sale' : 'Satışda deyil';

  return (
    <article className="art-card">
      <Link className="art-picture" to={artworkPath(artwork)}>
        <img src={imageUrl(firstPhoto(artwork))} alt={artwork.title} loading="lazy"
          onError={event => {
            event.currentTarget.style.opacity = 0.2;
          }}/>
      </Link>

      <button type="button" onClick={() => toggleFavorite(artwork)}
        className={`heart-action ${favorited ? 'chosen' : ''}`}
        aria-label={t('favorites')} aria-pressed={favorited}>
        <Heart size={19} fill={favorited ? 'currentColor' : 'none'}/>
      </button>

      <Link to={artworkPath(artwork)} className="art-caption">
        <h3>{artwork.title}</h3>
        <p>{artwork.description}</p>

        {isNotForSale && (
          <span className="artwork-sold-label">{notForSaleText}</span>
        )}

        <div className="art-price">
          <span>{t('price')}</span>
          <strong>{formatPrice(artwork.price, lang)}</strong>
        </div>
      </Link>
    </article>
  );
}

export function SimpleInfoPage({ title, description, children }) {
  return (
    <div className="page-wrap">
      <div className="intro">
        <span className="eyebrow">BLUESPARROW</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>

      {children}
    </div>
  );
}

export function LocalOnlyNotice() {
  const { t } = useLanguage();

  return (
    <p className="hint notice-soft">
      <ShoppingBag size={16}/>
      {t('cartNotice')}
    </p>
  );
}