import type { Metadata } from "next";
import Link from "next/link";
import { Home, SearchX } from "lucide-react";

import { Button } from "@/components/ui/Button";

// Next already emits `noindex` for 404 responses, so no robots override here.
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="w-full h-[calc(100vh-70px-32px)] flex flex-col items-center justify-center text-center px-4">
      <SearchX className="w-14 h-14 text-[#d2d2d7]" />
      <h1 className="text-3xl font-semibold tracking-[-0.02em] text-[#1d1d1f] mt-3">
        This page doesn&apos;t exist
      </h1>
      <p className="text-sm text-[#7a7a7a] mt-2 max-w-md">
        The link may be broken, or the title you were looking for has moved.
      </p>
      <div className="flex items-center gap-3 mt-6">
        <Button href="/" varient="primary" size="md" icon={<Home className="w-4 h-4" />}>
          Go home
        </Button>
        <Link
          href="/search"
          className="text-sm font-semibold text-[#0066cc] hover:underline transition-colors"
        >
          Search movies
        </Link>
      </div>
    </div>
  );
}
