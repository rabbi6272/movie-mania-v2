"use client";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FileTrigger } from "react-aria-components";
import { Avatar, Card, Form, Separator, Spinner } from "@heroui/react";
import { Camera, Trash2 } from "lucide-react";

import { auth } from "@/utils/firebaseConfig";
import { useAuth } from "@/hooks/useAuth";
import { getAllMovies } from "@/hooks/useMoviesServices";
import { getPlaylists } from "@/hooks/usePlaylistServices";
import { deleteAvatar, getAvatar, saveAvatar } from "@/hooks/useProfileServices";

import { AuthTextField } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { getAvatarColor, getInitials } from "@/components/UserAvatar";

export function ProfileClient() {
  const { user, userID, updateDisplayName, isLoading } = useAuth();
  const [authReady, setAuthReady] = useState(false);
  const [isPhotoSaving, setIsPhotoSaving] = useState(false);
  const queryClient = useQueryClient();
  const [editedName, setEditedName] = useState<string | null>(null);

  const { data: avatar } = useQuery({
    queryKey: ["avatar", userID],
    queryFn: () => getAvatar(userID),
    enabled: !!userID,
  });
  const { data: movies } = useQuery({
    queryKey: ["movies", userID],
    queryFn: () => getAllMovies(userID),
    enabled: !!userID,
    staleTime: 2 * 60 * 1000,
  });
  const { data: playlists } = useQuery({
    queryKey: ["playlists", userID],
    queryFn: () => getPlaylists(userID),
    enabled: !!userID,
    staleTime: 2 * 60 * 1000,
  });

  useEffect(() => {
    auth.authStateReady().then(() => setAuthReady(true));
  }, []);

  if (!user) {
    return (
      <div className="w-full h-[calc(100vh-70px)] flex flex-col items-center justify-center gap-3">
        {authReady ? (
          <>
            <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f]">You are not logged in</h1>
            <p className="text-sm text-[#7a7a7a]">Log in to view and update your profile.</p>
            <Button href="/login">Log in</Button>
          </>
        ) : (
          <Spinner aria-label="Loading profile" />
        )}
      </div>
    );
  }

  const avatarSrc = avatar ?? user.photoURL;
  const name = editedName ?? user.displayName ?? "";
  const watchedCount = movies?.filter((movie) => movie.watched === true).length;
  const tvCount = movies?.filter((movie) => movie.media_type === "tv").length;

  const details = [
    ["Member since", new Date(user.metadata.creationTime).toLocaleDateString("en-US", { dateStyle: "long" })],
    ["Signs in with", user.providerData.map(({ providerId }) => (providerId === "google.com" ? "Google" : "Email")).join(", ")],
    ["Saved titles", movies?.length],
    ["Watched", watchedCount],
    ["Want to watch", movies && movies.length - watchedCount],
    ["Movies", movies && movies.length - tvCount],
    ["TV series", tvCount],
    ["Playlists", playlists?.length],
  ];

  async function handlePhotoSelect(files: FileList | null) {
    if (!files?.length) return;
    try {
      setIsPhotoSaving(true);
      const newAvatar = await saveAvatar(userID, files[0]);
      queryClient.setQueryData(["avatar", userID], newAvatar);
      toast.success("Photo updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsPhotoSaving(false);
    }
  }

  async function handlePhotoRemove() {
    try {
      setIsPhotoSaving(true);
      await deleteAvatar(userID);
      queryClient.setQueryData(["avatar", userID], null);
      toast.success("Photo removed");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsPhotoSaving(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      toast.error("Please enter your name");
      return;
    }

    try {
      await updateDisplayName(trimmedName);
      setEditedName(null);
      toast.success("Profile updated");
    } catch (error) {
      console.error(error);
      toast.error("Could not update your profile. Please try again.");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-70px-32px)] px-4 py-8">
      <Card className="w-full max-w-sm p-6 md:p-7 rounded-lg border border-[#e0e0e0] bg-white shadow-none">
        <Card.Header className="items-center text-center gap-1">
          <Card.Title className="text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f]">Profile</Card.Title>
          <Card.Description className="text-sm text-[#7a7a7a]">{user.email}</Card.Description>
        </Card.Header>

        <Card.Content>
          <div className="flex flex-col items-center gap-3 mb-4">
            <Avatar className="w-30 h-30 rounded-full text-2xl">
              {avatarSrc && <Avatar.Image src={avatarSrc} alt="Your profile photo" className="object-cover" />}
              <Avatar.Fallback className={`${getAvatarColor("")} text-white font-semibold`}>
                {getInitials(user.displayName, user.email)}
              </Avatar.Fallback>
            </Avatar>
            <div className="flex flex-wrap justify-center gap-2">
              <FileTrigger acceptedFileTypes={["image/*"]} onSelect={handlePhotoSelect}>
                <Button type="button" varient="secondary" size="sm" icon={<Camera className="w-4 h-4" />} loading={isPhotoSaving}>
                  {avatarSrc ? "Change photo" : "Upload photo"}
                </Button>
              </FileTrigger>
              {avatar && (
                <Button type="button" varient="danger-soft" size="sm" icon={<Trash2 className="w-4 h-4" />} onClick={handlePhotoRemove} loading={isPhotoSaving}>
                  Remove photo
                </Button>
              )}
            </div>
          </div>

          <Form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <AuthTextField label="Full name" autoComplete="name" value={name} onChange={setEditedName} />
            <Button className="w-full mt-1 font-semibold" loading={isLoading}>
              Save changes
            </Button>
          </Form>

          <Separator className="my-5" />

          <dl className="flex flex-col gap-3 text-sm">
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-[#7a7a7a]">{label}</dt>
                <dd className="font-semibold text-[#1d1d1f]">{value ?? "—"}</dd>
              </div>
            ))}
          </dl>
        </Card.Content>
      </Card>
    </div>
  );
}
