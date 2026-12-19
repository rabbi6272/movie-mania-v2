"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Film, LayoutGrid, RotateCw, SearchX, Tv } from "lucide-react";

import { SmallMovieCard } from "@/components/SmallMovieCard";
import { CardGridSkeleton } from "@/components/ui/CardGridSkeleton";
import Pagination from "@/components/Pagination";
import { useSearchMovies } from "@/hooks/useSearchMovies";
import { Button } from "@/components/ui/Button";
import { Search } from "@/components/ui/Search";

const MEDIA_FILTERS = [
  { value: "all", label: "All", icon: <LayoutGrid className="w-4 h-4" /> },
  { value: "movie", label: "Movies", icon: <Film className="w-4 h-4" /> },
  { value: "tv", label: "TV Series", icon: <Tv className="w-4 h-4" /> },
];

const SUGGESTED_SEARCHES = [
  "Inception",
  "Interstellar",
  "Dune",
  "Oppenheimer",
  "The Dark Knight",
];

export function SearchClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const {
    searchQuery,
    setSearchQuery,
    searchedMovies,
    totalPages,
    totalResults,
    searchLoading,
    searchFetching,
    searchError,
    searchPage,
    setSearchPage,
    refetch,
  } = useSearchMovies();

  const [mediaFilter, setMediaFilter] = useState("all");

  useEffect(() => {
    if (initialQuery) setSearchQuery(initialQuery);
  }, [initialQuery, setSearchQuery]);


  const filteredMovies = useMemo(() => {
    if (mediaFilter === "all") return searchedMovies;
    return searchedMovies.filter(
      (movie) => (movie.media_type || "movie") === mediaFilter,
    );
  }, [searchedMovies, mediaFilter]);

  function handlePageChange(page) {
    setSearchPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const hasQuery = searchQuery.trim().length > 0;
  const hasResults = searchedMovies.length > 0;

  return (
    <div className="w-full pb-8">
      {/* Search bar */}
      <div className="w-full px-4 md:px-10 lg:px-15 xl:px-20 py-4">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex justify-center"
          role="search"
        >
          <Search value={searchQuery} onChange={setSearchQuery} autoFocus />
        </form>

        {/* Media type toggle */}
        {hasQuery && (
          <div className="flex items-center justify-center gap-2 mt-4">
            {MEDIA_FILTERS.map((filter) => (
              <Button
                key={filter.value}
                onClick={() => setMediaFilter(filter.value)}
                varient={mediaFilter === filter.value ? "primary" : "outline"}
                size="sm"
                icon={filter.icon}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Searching indicator (keeps previous results visible) */}
      {searchFetching && !searchLoading && (
        <div className="flex justify-center py-3" aria-live="polite">
          <span className="flex items-center gap-2 text-sm text-[#1d1d1f] bg-white border border-[#e0e0e0] rounded-full px-5 py-2">
            <span className="w-4 h-4 border-2 border-[#d2d2d7] border-t-[#0066cc] rounded-full animate-spin" />
            Searching…
          </span>
        </div>
      )}

      {/* First-ever load */}
      {searchLoading && (
        <CardGridSkeleton className="w-full grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-10 gap-2 px-4 my-2" />
      )}

      {/* Error */}
      {!searchLoading && searchError && (
        <div className="w-full flex items-center justify-center py-8">
          <div className="flex flex-col items-center gap-3 text-center px-4">
            <AlertCircle className="w-10 h-10 text-red-400" />
            <h1 className="text-lg font-semibold text-red-400">
              Something went wrong while searching
            </h1>
            <Button
              onClick={() => refetch()}
              className="mt-2"
              size="lg"
              icon={<RotateCw className="w-5 h-5" />}
            >
              Try again
            </Button>
          </div>
        </div>
      )}

      {/* Results */}
      {!searchLoading && !searchError && hasQuery && hasResults && (
        <>
          <h1 className="sr-only">
            Search results for &ldquo;{searchQuery.trim()}&rdquo;
          </h1>
          <div className="flex items-center justify-between px-4 md:px-6 mt-1 mb-2">
            <p className="text-xs md:text-sm text-[#7a7a7a] font-normal">
              {totalResults > 0
                ? `Found ${totalResults.toLocaleString()} ${totalResults === 1 ? "title" : "titles"
                }`
                : "Searching…"}
            </p>
            {mediaFilter !== "all" && filteredMovies.length > 0 && (
              <p className="text-xs text-[#7a7a7a]">
                Showing {filteredMovies.length} of {searchedMovies.length} on this page
              </p>
            )}
          </div>

          <div
            className="w-full grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-10 gap-2 px-4 my-2"
            aria-busy={searchFetching}
          >
            {filteredMovies.map((movie, index) => (
              <SmallMovieCard
                key={movie.tmdbId || movie.id || index}
                movie={movie}
                index={index}
              />
            ))}
          </div>

          <Pagination
            currentPage={searchPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {/* No results for a query */}
      {!searchLoading && !searchError && hasQuery && !hasResults && (
        <div className="w-full flex flex-col items-center justify-center py-14 px-4 text-center">
          <SearchX className="w-12 h-12 text-[#d2d2d7] mb-3" />
          <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f]">
            No results for &ldquo;{searchQuery.trim()}&rdquo;
          </h1>
          <p className="text-sm text-[#7a7a7a] mt-1">
            Check the spelling or try a different search.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 max-w-md">
            {SUGGESTED_SEARCHES.map((suggestion) => (
              <Button
                key={suggestion}
                onClick={() => setSearchQuery(suggestion)}
                varient="secondary"
                size="sm"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Blank query state */}
      {!searchQuery.trim() && (
        <div className="w-full flex flex-col items-center justify-center py-16 px-4 text-center">
          <h1 className="text-2xl xl:text-[34px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">Search for movies</h1>
          <p className="text-sm xl:text-[17px] text-[#7a7a7a] mt-2 max-w-full">
            Find your favorite movies and TV shows from millions of titles.
          </p>
        </div>
      )}
    </div>
  );
}