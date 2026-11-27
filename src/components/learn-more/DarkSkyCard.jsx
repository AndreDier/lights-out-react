import { ExploreBar } from '../common/SectionBar';

// Card in the Dark Sky Movement section: an image (or captioned figure) above a paragraph.
// `media` is the image element; the paragraph text is passed as children.
export default function DarkSkyCard({ media, children }) {
  return (
    <div className="dsm-card">
      <div className="dsm-card-img">
        {media}
        <ExploreBar />
      </div>
      <div className="dsm-card-info">
        <p>{children}</p>
      </div>
    </div>
  );
}
