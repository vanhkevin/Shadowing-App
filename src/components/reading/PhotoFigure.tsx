import Image from "next/image";
import type { ReadImage } from "@/data/reads";

interface PhotoFigureProps {
  image: ReadImage;
  caption?: string;
  // The first photo on the page: loaded straight away instead of when scrolled to.
  isPriority?: boolean;
  className?: string;
}

// A photo with its caption and the credit its licence asks for, linked to the file's page.
export function PhotoFigure({ image, caption, isPriority = false, className = "" }: PhotoFigureProps) {
  // Portrait and small photos keep their own size instead of stretching across the column.
  const isNarrow = image.height > image.width || image.width < 700;
  return (
    <figure className={className}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={isPriority}
        sizes="(min-width: 1024px) 720px, 100vw"
        className={`rounded-2xl bg-line ${isNarrow ? "mx-auto max-h-[28rem] w-auto max-w-full" : "w-full"}`}
      />
      <figcaption className="mt-1.5 text-xs leading-snug text-muted">
        {caption && <span className="text-ink">{caption} </span>}
        <a href={image.href} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2">
          Photo: {image.credit}
        </a>
      </figcaption>
    </figure>
  );
}
