import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Loader2 } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PageLoader = () => (
  <div className="flex flex-1 items-center justify-center py-20 text-muted-foreground gap-2">
    <Loader2 className="size-5 animate-spin text-primary" />
    <span className="text-sm font-medium">Loading...</span>
  </div>
);

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground antialiased">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
