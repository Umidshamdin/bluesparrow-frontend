import { portraits, landscapes, stillLifes } from './artworks.js';
import { abstracts, historicalPaintings, genrePaintings } from './extraArtworks.js';

export const categories = [
  {
    slug: 'portrait',
    name: 'Portret',
    title: 'Portret əsərləri',
    subtitle: 'İnsan və ifadə sənəti',
    description: 'İnsan simaları, xarakterlər və fərqli duyğuların sənət vasitəsilə canlandırıldığı əsərlər.',
  },
  {
    slug: 'landscape',
    name: 'Mənzərə',
    title: 'Mənzərə əsərləri',
    subtitle: 'Təbiətin rəngləri',
    description: 'Dağlar, meşələr, çaylar və təbiətin gözəlliyini əks etdirən mənzərə rəsmləri.',
  },
  {
    slug: 'still-life',
    name: 'Natürmort',
    title: 'Natürmort əsərləri',
    subtitle: 'Detalların gözəlliyi',
    description: 'Çiçəklər, meyvələr və gündəlik əşyaların bədii kompozisiyalarda təsviri.',
  },
  {
    slug: 'abstract',
    name: 'Abstrakt',
    title: 'Abstrakt əsərlər',
    subtitle: 'Rəng və formaların harmoniyası',
    description: 'Sərbəst rənglər, qeyri-adi formalar və yaradıcı ifadələrlə zəngin abstrakt əsərlər.',
  },
  {
    slug: 'history',
    name: 'Tarixi rəsm',
    title: 'Tarixi rəsm əsərləri',
    subtitle: 'Tarix sənətin gözü ilə',
    description: 'Tarixi hadisələri, döyüşləri və keçmiş dövrlərin mühüm məqamlarını əks etdirən rəsmlər.',
  },
  {
    slug: 'genre',
    name: 'Məişət səhnələri',
    title: 'Məişət səhnələri',
    subtitle: 'Gündəlik həyatın sənəti',
    description: 'İnsanların gündəlik həyatını, ənənələrini və sosial münasibətlərini əks etdirən əsərlər.',
  },
];

const collections = {
  portrait: portraits,
  landscape: landscapes,
  'still-life': stillLifes,
  abstract: abstracts,
  history: historicalPaintings,
  genre: genrePaintings,
};

export const artworks = categories.flatMap((category) =>
  collections[category.slug].map((artwork) => ({
    ...artwork,
    category: category.slug,
    categoryName: category.name,
    url: `/artworks/${category.slug}/${artwork.id}`,
  }))
);

export const formatPrice = (price) => `${new Intl.NumberFormat('az-AZ').format(price)} ₼`;

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}

export function getCategoryArtworks(slug) {
  return artworks.filter((artwork) => artwork.category === slug);
}

export function getArtwork(category, id) {
  return artworks.find((artwork) => artwork.category === category && String(artwork.id) === String(id));
}

export function getArtworkPath(category, id) {
  return `/artworks/${category}/${id}`;
}
