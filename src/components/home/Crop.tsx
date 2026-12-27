interface CropProps {
  src: string;
  alt: string;
  /** Intrinsic size of the source photo, in pixels. */
  size: [width: number, height: number];
  /** Region of the source to show, in source pixels. The box takes its aspect ratio. */
  region: [x: number, y: number, width: number, height: number];
  className?: string;
}

/** Shows an exact region of a photo, so faces are framed the same way at every screen width. */
const Crop = ({ src, alt, size: [sw, sh], region: [x, y, w, h], className = "" }: CropProps) => (
  <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
    <img
      src={src}
      alt={alt}
      width={sw}
      height={sh}
      loading="lazy"
      className="absolute h-auto max-w-none"
      style={{ width: `${(sw / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
    />
  </div>
);

export default Crop;
