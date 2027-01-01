import { HeadContent, Outlet, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import PageCurtain from "@/components/PageCurtain";

export const Route = createRootRoute({
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <HeadContent />
      <SiteNav />
      <Outlet />
      <Footer />
      <CustomCursor />
      <PageCurtain />
      <Toaster />
    </>
  );
}
