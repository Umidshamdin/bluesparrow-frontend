import ArtworkCarousel from '../ArtworkCarousel/ArtworkCarousel.jsx';
import { landscapes } from '../../data/artworks.js';

export default function LandscapeSection() {
  return (
    <ArtworkCarousel
      id="menzere"
      title="Mənzərə əsərləri"
      subtitle="Təbiətin rəngləri"
      description="Dağların əzəməti, çayların sakitliyi və təbiətin sonsuz rəngləri. Müxtəlif dövrlərin mənzərə rəsmləri ilə tanış olun."
      artworks={landscapes}
      variant="muted"
    />
  );
}
