import Button from "@/components/ui/Button";

export default function ContactCTA() {
  return (
    <section className="bg-ink text-cream py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Looking for the right titles for your school? {/* CTA HEADLINE */}
        </h2>
        <p className="text-cream/70 mt-4">
          Get in touch and our team will help you find the right fit.{" "}
          {/* CTA SUBHEADING */}
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/contact" variant="primary">
            Enquire now
          </Button>
        </div>
      </div>
    </section>
  );
}
