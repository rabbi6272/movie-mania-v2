"use client";
import Image from "next/image";
import Link from "next/link";
import { memo, useState, ViewTransition } from "react";

import { getPosterURL } from "@/api/tmdb";
import type { Movie } from "@/types/movie";

import { Star } from "lucide-react";

export const SmallMovieCard = memo(function SmallMovieCard({
  movie,
  index,
}: { movie: Movie; index: number }) {
  const posterURL = getPosterURL(movie.poster_path, "w342");
  const year = movie.release_date?.substring(0, 4) || "N/A";
  const mediaType = movie.media_type || "movie";
  const detailPath = mediaType === "tv" ? `/tv/${movie.tmdbId || movie.id}` : `/movie/${movie.tmdbId || movie.id}`;
  const [clicked, setClicked] = useState(false);

  return (
    <Link
      href={detailPath}
      className="h-auto w-full mx-auto rounded-md border border-[#e0e0e0] hover:border-[#0066cc]/45 flex flex-col cursor-pointer bg-white transition-colors duration-200 overflow-hidden group animate-fadeIn"
      style={{ animationDelay: `${index * 10}ms` }}
      onClick={() => setClicked(true)}
    >
      <ViewTransition name={clicked ? `poster-${mediaType}-${movie.tmdbId || movie.id}` : undefined} share="auto" default="none">
        <div className="relative w-full aspect-3/4 overflow-hidden bg-[#f5f5f7]">
          {posterURL ? (
            <Image
              fill
              src={posterURL}
              alt={movie.title}
              loading={index < 8 ? "eager" : "lazy"}
              className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
              sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, (max-width: 1024px) 16vw, 12vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#7a7a7a] text-sm">
              No Image
            </div>
          )}

          {mediaType === "tv" && (
            <div className="absolute top-1.5 left-1.5">
              <span className="bg-[#1d1d1f]/85 text-white text-[9px] lg:text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none">
                TV
              </span>
            </div>
          )}
          {movie.watched === true && (
            <div className="bg-[#0066cc] text-white rounded-full p-0.5 absolute top-1.5 right-1.5">
              <svg className="w-2.5 lg:w-3.5 h-2.5 lg:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
      </ViewTransition>
      <div className="p-2 lg:p-2.5">
        <h3 className="text-[#1d1d1f] text-sm lg:text-[15px] font-semibold tracking-[-0.014em] truncate leading-snug">
          {movie.title}
        </h3>
        <p className="text-[11px] lg:text-xs text-[#7a7a7a] font-normal mt-0.5 flex items-center justify-between leading-4">
          {year}
          {movie.vote_average > 0 && (
            <span className="flex items-center justify-center gap-0.5 bg-[#f5f5f7] text-[#1d1d1f] px-1.5 py-0.5 rounded-full font-semibold">
              <Star className="w-3 h-3 fill-current text-yellow-500" />
              {movie.vote_average.toFixed(1)}
            </span>
          )}</p>
      </div>
    </Link>
  );
});
