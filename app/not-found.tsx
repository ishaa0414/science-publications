import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for could not be found.",
};

export default function NotFound() {
  return (
    <section className="py-24">
<Container>
<div className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <SectionLabel>404</SectionLabel>
      <h1 className="font-display text-ink text-4xl font-bold sm:text-5xl">
        Page not found
      </h1>
      <p className="text-ink/70 mt-4 text-base sm:text-lg">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved.
      </p>
      <div className="mt-8">
        <Button href="/" variant="primary">
          Back to home
        </Button>
      </div>
    </div>
</Container>
</section>
  );
}
