import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { CATALOG_PDF } from "@/lib/catalog";
import Container from "@/components/ui/Container";

function catalogPdfExists(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", CATALOG_PDF.publicPath));
}

export default function CatalogHelpPanel() {
  const hasPdf = catalogPdfExists();

  return (
    <section className="bg-linen-canvas border-t border-black/10 pt-24 pb-24">
      <Container>
        <div
          className={`grid grid-cols-1 divide-y divide-black/10 overflow-hidden rounded-3xl border border-black/10 bg-white ${
            hasPdf ? "md:grid-cols-2 md:divide-x md:divide-y-0" : ""
          }`}
        >
          <div className="p-6 md:p-10">
            <h3 className="font-display text-ink-black text-3xl font-bold">
              Need something specific?
            </h3>
            <p className="text-sage-mute mt-3 max-w-md text-base leading-relaxed">
              We also make copies, diaries and custom titles with your
              school&apos;s name. Tell us what you need and we&apos;ll work it
              out.
            </p>
            <Link
              href="/contact#enquiry"
              className="bg-saffron text-ink-black hover:bg-saffron-hover mt-6 inline-flex items-center rounded-full px-6 py-3 text-sm font-bold transition-colors"
            >
              Send an enquiry
            </Link>
          </div>

          {hasPdf && (
            <div className="p-6 md:p-10">
              <h3 className="font-display text-ink-black text-3xl font-bold">
                Prefer a PDF?
              </h3>
              <p className="text-sage-mute mt-3 max-w-md text-base leading-relaxed">
                Download our full catalog to browse offline or share with your
                school&apos;s purchase committee.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={CATALOG_PDF.href}
                  download
                  className="border-ink-black text-ink-black hover:bg-ink-black hover:text-white-plate inline-flex items-center rounded-full border bg-transparent px-6 py-3 text-sm font-bold transition-colors"
                >
                  Download the catalog
                </a>
                <span className="text-sage-mute text-sm">
                  {CATALOG_PDF.fileInfo}
                </span>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
