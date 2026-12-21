"use client";
import { useState, useEffect, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Bookmark, Eye, Film, LayoutGrid, Tv } from "lucide-react";

import { useMovieStore } from "@/store/store";
import { useAuth } from "@/hooks/useAuth";
import { getAllMovies } from "@/hooks/useMoviesServices";

import { Button } from "@/components/ui/Button";
import { CardGridSkeleton } from "@/components/ui/CardGridSkeleton";
import { SmallMovieCard } from "@/components/SmallMovieCard";
import { PlaylistSection } from "@/components/playlists/PlaylistSection";
import { GuestHeroSection } from "@/components/home/GuestHeroSection";
import { EmptyLibrary } from "@/components/home/EmptyLibrary";

export function HomeClient({ trending }: { trending: React.ReactNode }) {
  const [categoryFilter, setategoryFilter] = useState<"all" | "wantToWatch" | "watched">("wantToWatch");
  const [mediaTypeFilter, setMediaTypeFilter] = useState<("movie" | "tv")[]>([]);
  const { userID } = useAuth();
  const setSavedMovies = useMovieStore((state) => state.setSavedMovies);
  const { data: savedMovies = [], isLoading: moviesLoading } = useQuery({
    queryKey: ["movies", userID],
    queryFn: () => getAllMovies(userID),
    enabled: !!userID,
    staleTime: 2 * 60 * 1000,
  });

  const toggleMediaType = useCallback((type: "movie" | "tv") => {
    setMediaTypeFilter((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const filteredMovies = useMemo(() => {
    let result = savedMovies;

    if (categoryFilter === "wantToWatch") {
      result = result?.filter((movie) => movie.watched !== true);
    } else if (categoryFilter === "watched") {
      result = result?.filter((movie) => movie.watched === true);
    }

    if (mediaTypeFilter.length > 0) {
      result = result?.filter((movie) =>
        mediaTypeFilter.includes(movie.media_type || "movie")
      );
    }

    return result ?? [];
  }, [categoryFilter, mediaTypeFilter, savedMovies]);

  const watchedCount = useMemo(
    () => savedMovies?.filter((movie) => movie.watched === true).length || 0,
    [savedMovies],
  );

  useEffect(() => {
    if (savedMovies) {
      setSavedMovies(savedMovies);
    }
  }, [savedMovies, setSavedMovies]);

  if (userID && moviesLoading) {
    return (
      <CardGridSkeleton className="w-full grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-1 md:gap-2 xl:gap-3 px-2 md:px-4 py-5" />
    );
  }

  if (!userID) {
    return (
      <>
        <GuestHeroSection />
        {trending}
      </>
    )
  }

  return (
    <>
      <h1 className="sr-only">Your MovieMania watchlist</h1>
      <div className="w-full py-5 px-4 md:pl-6 flex items-center overflow-x-auto gap-2 md:gap-3 scrollbar-hide">
        <Button
          onClick={() => setategoryFilter("all")}
          varient={categoryFilter === "all" ? "primary" : "secondary"}
          size="sm"
          icon={<LayoutGrid className="w-4 h-4" />}>
          All
        </Button>
        <Button
          varient={categoryFilter === "wantToWatch" ? "primary" : "secondary"}
          size="sm"
          icon={<Bookmark className="w-4 h-4" />}
          onClick={() => setategoryFilter("wantToWatch")}>
          Want to Watch
        </Button>
        <Button
          varient={categoryFilter === "watched" ? "primary" : "secondary"}
          size="sm"
          icon={<Eye className="w-4 h-4" />}
          onClick={() => setategoryFilter("watched")}>
          Watched
        </Button>
        <Button
          varient={mediaTypeFilter.includes("movie") ? "primary" : "secondary"}
          size="sm"
          icon={<Film className="w-4 h-4" />}
          onClick={() => toggleMediaType("movie")}>
          Movie
        </Button>
        <Button
          varient={mediaTypeFilter.includes("tv") ? "primary" : "secondary"}
          size="sm"
          icon={<Tv className="w-4 h-4" />}
          onClick={() => toggleMediaType("tv")}>
          Tv Series
        </Button>
      </div>

      <PlaylistSection userID={userID} />

      {savedMovies.length > 0 ? (
        <div className="mt-6">
          <div className="px-2 md:px-4 xl:px-6 mb-2">
            <p className="text-xs md:text-sm text-[#7a7a7a] font-normal tracking-[-0.014em]">
              {savedMovies.length} {savedMovies.length === 1 ? "title" : "titles"} saved
              {watchedCount > 0 && ` · ${watchedCount} watched`}
            </p>
          </div>

          {filteredMovies.length > 0 ? (
            <div className="w-full grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-1 md:gap-2 xl:gap-3 px-2 md:px-4">
              {filteredMovies?.map((movie, index) => (
                <SmallMovieCard
                  key={movie.id}
                  movie={movie}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <EmptyLibrary />
          )}
        </div>
      ) : (
        <EmptyLibrary />
      )}

      {trending}
    </>
  );
}
