import { type ReactNode, lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHead from "@/components/PageHead";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

// The demo portal is large and few visitors need it, so it loads on request.
const Demo = lazy(() => import("./pages/Demo"));
const LoginRoute = lazy(() => import("./pages/LoginRoute"));
const Chatbot = lazy(() => import("@/components/Chatbot"));

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HideChrome = ["/demo", "/login"];

const AppLayout = () => {
  const { pathname } = useLocation();
  const hideChrome = HideChrome.includes(pathname);

  return (
    <>
      <PageHead />
      <ScrollToTop />
      {!hideChrome && <Navbar />}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Navigate to="/#services" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogArticle />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/login" element={<LoginRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {pathname === "/demo" && <Chatbot />}
      </Suspense>
      {!hideChrome && <Footer />}
    </>
  );
};

/** The router is passed in: the browser and the prerender step need different ones. */
const App = ({ router }: { router: (children: ReactNode) => ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {router(<AppLayout />)}
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
