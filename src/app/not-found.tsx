import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#0b0a09] text-[#f5efe6]">
      <Navbar subtitle="Crafting Sound. Shaping Experiences." />
      <main className="flex flex-1 items-center justify-center px-5 py-24 text-center">
        <div className="max-w-md">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-[#d7ab6e]">
            404 • Signal Not Found
          </p>
          <h1
            id="main-content"
            tabIndex={-1}
            className="mt-3 font-serif-editorial text-4xl font-medium text-[#f5efe6] sm:text-5xl"
          >
            Off the Mastering Tape
          </h1>
          <p className="mt-3 text-sm text-[#b5a998]">
            The studio page you requested doesn&apos;t exist or has been archived. Return to the showcase or browse our full production catalog.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#d7ab6e] px-5 py-2 text-xs font-semibold text-[#0b0a09] transition-colors hover:bg-[#ebc894]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Studio Home</span>
            </Link>
            <Link
              href="/work"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d7ab6e]/45 bg-[#12100d] px-5 py-2 text-xs font-medium text-[#f5efe6] transition-colors hover:border-[#ebc894]"
            >
              <Compass className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>
      </main>
      <ContactFooter subtitle="Crafting Sound. Shaping Experiences." />
    </div>
  );
}
