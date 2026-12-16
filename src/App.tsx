import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { lazy, Suspense } from "react";
import ScrollToTop from "./components/ScrollToTop";
import CookieBanner from "./components/CookieBanner";
import Index from "./pages/Index";

const Angehoerige = lazy(() => import("./pages/Angehoerige"));
const Familienseminar = lazy(() => import("./pages/Familienseminar"));
const Agenturen = lazy(() => import("./pages/Agenturen"));
const UeberMich = lazy(() => import("./pages/UeberMich"));
const Kontakt = lazy(() => import("./pages/Kontakt"));
const Videos = lazy(() => import("./pages/Videos"));
const Impressum = lazy(() => import("./pages/Impressum"));
const Datenschutz = lazy(() => import("./pages/Datenschutz"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();


const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={basename}>
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/fuer-angehoerige" element={<Angehoerige />} />
              <Route path="/familienseminar" element={<Familienseminar />} />
              <Route path="/fuer-agenturen" element={<Agenturen />} />
              <Route path="/ueber-mich" element={<UeberMich />} />
              <Route path="/kontakt" element={<Kontakt />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              {/* Frühere Adressen führen auf die neuen Seiten */}
              <Route path="/24h-betreuung" element={<Navigate to="/fuer-angehoerige" replace />} />
              <Route path="/demenz-schulungen/*" element={<Navigate to="/fuer-agenturen" replace />} />
              <Route path="/faq" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <CookieBanner />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;