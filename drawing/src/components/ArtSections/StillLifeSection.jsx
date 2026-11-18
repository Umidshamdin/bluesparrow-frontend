import ArtworkCarousel from '../ArtworkCarousel/ArtworkCarousel.jsx';
import { stillLifes } from '../../data/artworks.js';

export default function StillLifeSection() {
  return (
    <ArtworkCarousel
      id="naturmort"
      title="Natürmort əsərləri"
      subtitle="Detalların gözəlliyi"
      description="Çiçəklər, meyvələr və gündəlik əşyalar rəssamların baxışında yeni məna qazanır. Zərif natürmort kompozisiyalarını kəşf edin."
      artworks={stillLifes}
      variant="warm"
    />
  );
}
