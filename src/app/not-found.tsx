import type { Metadata } from "next";
import NotFoundPage from "@/components/not-found/NotFoundPage";

export const metadata: Metadata = {
  title: "Coming Soon | Solenzé",
  description:
    "Discover handcrafted Solenzé timepieces, arriving soon.",
};

export default function NotFound() {
  return <NotFoundPage />;
}
