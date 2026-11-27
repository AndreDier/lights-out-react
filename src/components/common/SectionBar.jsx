// Decorative dividers used throughout the site.

// Full-width rule between the page's content boxes.
export function SectionBar() {
  return <hr className="section-bar" />;
}

// Short underline below a heading inside a content box.
export function SubSectionBar() {
  return <div className="sub-section-bar" aria-hidden="true"></div>;
}

// Thin bar under a card image. Pass as="span" when it sits inside a <button>,
// where a <div> is not allowed.
export function ExploreBar({ as: Tag = 'div' }) {
  return <Tag className="explore-bar" aria-hidden="true"></Tag>;
}
