import { SubSectionBar } from './SectionBar';

// One "content box" card on a page. With a `heading`, the box starts with the
// outlined section title and its underline. `label` names the section for screen
// readers when there is no visible heading.
export default function ContentSection({ heading, label, children }) {
  return (
    <section className="content-box" aria-label={label}>
      {heading && (
        <>
          <h2 className="text-outline small-margin">{heading}</h2>
          <SubSectionBar />
        </>
      )}
      {children}
    </section>
  );
}
