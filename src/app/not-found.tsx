import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#a7a7a7] px-4 py-10">
      <main
        id="main-content"
        tabIndex={-1}
        className="linktree-sheet w-full max-w-[520px] rounded-[28px] px-6 py-16 text-center"
      >
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#555555]">
          404 • Page Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#111111]">
          @Amplogic_Audio
        </h1>
        <p className="mt-2 text-sm text-[#4a4a4a]">
          This link could not be found. Return to the main Amplogic Audio page.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#111111] px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to @Amplogic_Audio</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
