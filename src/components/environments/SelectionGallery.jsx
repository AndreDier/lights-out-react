import ContentSection from '../common/ContentSection';

// Frame shared by both selection steps on the Environments page: a grid of
// cards (passed as children) with an image-credit caption and a back button.
export default function SelectionGallery({ backLabel, onBack, children }) {
  return (
    <ContentSection label="Environment selection gallery">
      <figure className="section-figure">
        <div className="two-step">
          <div className="two-step-list">{children}</div>
        </div>
        <figcaption className="figure-image-source">
          Above Images cited on their respective pages.
        </figcaption>
      </figure>

      <button className="button back-button" id="twoStep-back" type="button" onClick={onBack}>
        {backLabel}
      </button>
    </ContentSection>
  );
}
