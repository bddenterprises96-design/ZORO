import Image from "next/image";

export default function ProductGallery({
  image,
  name,
}: {
  image: string;
  name: string;
}) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}
