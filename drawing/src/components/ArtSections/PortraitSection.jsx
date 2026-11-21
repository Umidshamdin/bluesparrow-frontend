import ArtworkCarousel from '../ArtworkCarousel/ArtworkCarousel.jsx';
import { portraits } from '../../data/artworks.js';

export default function PortraitSection() {
  return (
    <ArtworkCarousel
      id="portret"
      title="Portret əsərləri"
      subtitle="İnsan və ifadə sənəti"
      description="Hər simada fərqli bir hekayə gizlənir. Klassik və müasir portret sənətinin ən diqqətçəkən nümunələrini kəşf edin."
      artworks={portraits}
      variant="light"
    />
  );
}
