import Image from "next/image";

export function FoodPlate({
  src,
  alt,
  label,
  width,
  height,
  aspect = "aspect-[4/3]",
  objectPosition = "object-center",
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  aspect?: string;
  objectPosition?: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 40vw, 100vw"
        priority={priority}
        className={`${aspect} w-full border border-[#212120]/25 object-cover ${objectPosition}`}
      />
      <figcaption className="mt-2 border-t border-[#212120]/20 pt-2 text-[0.7rem] tracking-[0.08em] text-[#212120]/80 uppercase">
        {label}
      </figcaption>
    </figure>
  );
}
