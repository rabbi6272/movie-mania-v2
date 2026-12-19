"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Library, Plus } from "lucide-react";

import { getPlaylists, getPlaylistItems } from "@/hooks/usePlaylistServices";
import type { PlaylistItem } from "@/types/playlist";

import { CreatePlaylistModal } from "./CreatePlaylistModal";
import { PlaylistCard } from "./PlaylistCard";
import { Button } from "../ui/Button";

function PlaylistSkeleton() {
  return (
    <div className="rounded-[18px] border border-[#e0e0e0] bg-white overflow-hidden animate-pulse">
      <div className="w-full aspect-16/10 bg-[#f5f5f7]" />
      <div className="p-3.5 space-y-2">
        <div className="h-3 bg-[#f0f0f0] rounded w-3/4" />
        <div className="h-2.5 bg-[#f0f0f0] rounded w-1/2" />
      </div>
    </div>
  );
}

export function PlaylistSection({ userID }: { userID: string | null }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const { data: playlists = [], isLoading, refetch } = useQuery({
    queryKey: ["playlists", userID],
    queryFn: () => getPlaylists(userID),
    enabled: !!userID,
    staleTime: 2 * 60 * 1000,
  });

  const { data: previewItems = {} } = useQuery({
    queryKey: ["playlistPreviews", playlists.map((p) => p.id)],
    queryFn: async () => {
      const result: Record<string, PlaylistItem[]> = {};
      await Promise.all(
        playlists.slice(0, 8).map(async (playlist) => {
          try {
            result[playlist.id] = (await getPlaylistItems(playlist.id)).slice(0, 4);
          } catch {
            result[playlist.id] = [];
          }
        }),
      );
      return result;
    },
    enabled: playlists.length > 0,
  });

  if (!userID) return null;

  return (
    <section className="w-full mt-1 px-2 md:px-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[#1d1d1f] font-semibold tracking-[-0.02em] text-lg md:text-xl flex items-center gap-2">
          <Library className="w-5 h-5 text-[#7a7a7a]" />
          My Playlists
        </h2>

        <Button varient="primary" onClick={() => setIsCreateOpen(true)} size="md" icon={<Plus className="w-4 h-4" />}>
          <span className="hidden sm:inline">Create Playlist</span>
          <span className="sm:hidden">Create</span>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <PlaylistSkeleton key={i} />
          ))}
        </div>
      ) : playlists.length === 0 ? (
        <div className="w-full py-10 flex flex-col items-center justify-center text-center rounded-[18px] border border-[#e0e0e0] bg-white">
          <Library className="w-10 h-10 text-[#d2d2d7]" />
          <p className="text-sm text-[#7a7a7a] mt-2">No playlists yet</p>
          <Button
            varient="primary"
            onClick={() => setIsCreateOpen(true)}
            size="md"
            className="mt-3"
            icon={<Plus className="w-4 h-4" />}
          >
            Create your first playlist
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
          {playlists.map((playlist, index) => (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              items={previewItems[playlist.id] || []}
              index={index}
            />
          ))}
        </div>
      )}

      {isCreateOpen && (
        <CreatePlaylistModal
          onClose={() => setIsCreateOpen(false)}
          onCreated={() => refetch()}
        />
      )}
    </section>
  );
}