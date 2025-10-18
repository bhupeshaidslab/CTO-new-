import Image, { ImageProps } from "next/image";
import type { MDXComponents } from "mdx/types";
import type { PropsWithChildren } from "react";

type MediaImageProps = ImageProps & {
  caption?: string;
};

const MediaImage = ({ caption, alt, ...props }: MediaImageProps) => {
  const { className, sizes, ...imageProps } = props;

  return (
    <figure className="media-image">
      <Image
        {...imageProps}
        alt={alt ?? ""}
        className={className ? `${className} media-image__image` : "media-image__image"}
        sizes={sizes ?? "(max-width: 768px) 100vw, 960px"}
      />
      {caption ? <figcaption className="media-image__caption">{caption}</figcaption> : null}
    </figure>
  );
};

type GalleryItem = MediaImageProps;

type MediaGalleryProps = {
  items: GalleryItem[];
};

const MediaGallery = ({ items }: MediaGalleryProps) => {
  return (
    <div className="media-gallery">
      {items.map((item, index) => (
        <MediaImage key={`${item.src}-${index}`} {...item} />
      ))}
    </div>
  );
};

type Metric = {
  label: string;
  value: string;
};

type MetricsGridProps = {
  items: Metric[];
};

const MetricsGrid = ({ items }: MetricsGridProps) => {
  return (
    <dl className="metrics-grid">
      {items.map((metric) => (
        <div className="metrics-grid__item" key={metric.label}>
          <dt className="metrics-grid__label">{metric.label}</dt>
          <dd className="metrics-grid__value">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
};

const Callout = ({ children }: PropsWithChildren) => {
  return <div className="callout">{children}</div>;
};

export const mdxComponents: MDXComponents = {
  a: ({ className, ...props }) => (
    <a
      {...props}
      className={className ? `${className} mdx-link` : "mdx-link"}
    />
  ),
  MediaImage,
  MediaGallery,
  MetricsGrid,
  Callout
};
