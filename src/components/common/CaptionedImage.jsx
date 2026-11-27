import { asset } from '../../lib/asset';

// An image with a caption below it. The caption (usually a source credit) is
// passed as children so it can contain links.
export default function CaptionedImage({
  className,
  imageClassName = 'wide-img-window',
  src,
  alt,
  children,
}) {
  return (
    <figure className={className}>
      <img className={imageClassName} src={asset(src)} alt={alt} />
      <figcaption>{children}</figcaption>
    </figure>
  );
}
