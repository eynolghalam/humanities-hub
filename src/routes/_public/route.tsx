import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";

// Reading pages (courses, books, lessons) are open to guests; AI and teacher features prompt sign-in inside the page.
export const Route = createFileRoute("/_public")({
  ssr: false,
  component: PublicLayout,
});

function PublicLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-10 pb-28 md:pb-10"><Outlet /></main>
      <MobileBottomNav />
    </div>
  );
}
