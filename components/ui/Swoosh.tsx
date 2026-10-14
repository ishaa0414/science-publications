type SwooshProps = {
  tone?: "saffron" | "white";
  className?: string;
};

/**
 * Hand-drawn saffron underline. Place inside a `relative inline-block` parent;
 * it stretches to the parent's width and sits just below the text.
 */
export default function Swoosh({
  tone = "saffron",
  className = "",
}: SwooshProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      className={`${tone === "white" ? "fill-white" : "fill-saffron"} absolute -bottom-2 left-0 h-2.5 w-full sm:h-3 ${className}`}
    >
      <path d="M2 9 C70 2 180 1 298 5 C185 6 80 9 2 12 C0 11 0 10 2 9 Z" />
    </svg>
  );
}
