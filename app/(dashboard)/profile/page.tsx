import type { Metadata } from "next";

import { ProfileClient } from "@/components/profile/ProfileClient";
import { NOINDEX_ROBOTS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Profile",
  description: "View and update your MovieMania profile.",
  alternates: { canonical: "/profile" },
  robots: NOINDEX_ROBOTS,
};

export default function ProfilePage() {
  return <ProfileClient />;
}
