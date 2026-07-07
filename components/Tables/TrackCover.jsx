import Image from "next/image";

export default function TrackCover({
  src,
  alt,
  size = "track",
}) {
  const sizeClass = {
    header: "h-25 w-25 md:h-[120px] md:w-[120px] rounded-2xl",
    track: "h-8 w-8 md:h-10 md:w-10 rounded-1xl",
  };

  return (
    <div
      className={`
        relative
        overflow-hidden
        border
        border-slate-700
        bg-slate-800
        shadow-md
        shrink-0
        ${sizeClass[size]}
      `}
    >
      <Image
        src={src || "/covers/default.jpg"}
        alt={alt}
        fill
        sizes={
          size === "header"
            ? "(max-width:768px) 64px,72px"
            : "(max-width:768px) 40px,48px"
        }
        className="
          object-cover
          transition-transform
          duration-300
          group-hover:scale-105
        "
      />
    </div>
  );
}