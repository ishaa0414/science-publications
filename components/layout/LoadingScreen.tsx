import Image from "next/image";

export default function LoadingScreen() {
  return (
    <div className="bg-cream flex h-full w-full flex-col items-center justify-center gap-6">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="border-lavender-mist absolute inset-0 rounded-full border-2" />
        <span className="border-t-maroon-plate absolute inset-0 animate-spin rounded-full border-2 border-transparent" />
        <Image
          src="/images/logo-curve-badge.png"
          alt="Science Publications"
          width={52}
          height={57}
          className="h-10 w-auto animate-pulse"
          priority
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="bg-maroon-plate h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.3s]" />
        <span className="bg-lime-spark h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.15s]" />
        <span className="bg-cobalt-band h-1.5 w-1.5 animate-bounce rounded-full" />
      </div>
    </div>
  );
}
