import { lazy, Suspense, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";
import { MobileTabBar } from "@/components/MobileTabBar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/sonner";
import { AdSenseLoader } from "@/lib/adsense";
import { BLOG_PAGES, BLOG_REDIRECTS, GUIDE_TEMPLATES } from "./blogRoutes";
import NotFound from "./pages/NotFound";

const Index = lazy(() => import("./pages/Index"));
const QuizIntro = lazy(() => import("./pages/QuizIntro"));
const DailyVersesPage = lazy(() => import("./pages/DailyVersesPage"));
const MassReadingsIndexPage = lazy(() => import("./pages/MassReadingsIndexPage"));
const MassReadingsDayPage = lazy(() => import("./pages/MassReadingsDayPage"));
const RandomBibleVersePage = lazy(() => import("./pages/RandomBibleVersePage"));
const QuizPage = lazy(() => import("./pages/QuizPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ResultadoPage = lazy(() => import("./pages/ResultadoPage"));
const GetResultPage = lazy(() => import("./pages/GetResultPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const PopeArticlePage = lazy(() => import("./pages/blog/PopeArticlePage"));
const SaintOfDayArticlePage = lazy(() => import("./pages/blog/SaintOfDayArticlePage"));
const CatholicFeastDateArticlePage = lazy(() => import("./pages/blog/CatholicFeastDateArticlePage"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Contact = lazy(() => import("./pages/Contact"));
const LockscreenPage = lazy(() => import("./pages/LockscreenPage"));
const RosaryPage = lazy(() => import("./pages/RosaryPage"));
const DonatePage = lazy(() => import("./pages/DonatePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));

const blogPages = [
  ...Object.entries(BLOG_PAGES).map(([slug, page]) => ({ slug, Page: lazy(page) })),
  ...GUIDE_TEMPLATES.flatMap(({ page, slugs }) => {
    const Page = lazy(page);
    return slugs.map((slug) => ({ slug, Page }));
  }),
];

const suspenseFallback = (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
  </div>
);

export function AppRoutes() {
  return (
    <AppErrorBoundary>
    <Suspense fallback={suspenseFallback}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/quiz-intro" element={<QuizIntro />} />
        <Route path="/daily-verses" element={<DailyVersesPage />} />
        <Route caseSensitive path="/Random-Bible-Verse" element={<Navigate to="/random-bible-verse/" replace />} />
        <Route path="/random-bible-verse" element={<RandomBibleVersePage />} />
        <Route path="/daily-verses/:date" element={<DailyVersesPage />} />
        <Route path="/daily-mass-readings" element={<MassReadingsIndexPage />} />
        <Route path="/daily-mass-readings/:slug" element={<MassReadingsDayPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/get-result" element={<GetResultPage />} />
        <Route path="/result" element={<ResultadoPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/page/:page" element={<BlogPage />} />
        <Route path="/lockscreen" element={<LockscreenPage />} />
        <Route path="/rosary" element={<RosaryPage />} />
        <Route path="/termos" element={<TermsOfUse />} />
        <Route path="/terms" element={<TermsOfUse />} />
        <Route path="/privacidade" element={<PrivacyPolicy />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/daily-catholic-prayers/" element={<Navigate to="/blog/daily-catholic-prayers/" replace />} />
        {blogPages.map(({ slug, Page }) => (
          <Route key={slug} path={`/blog/${slug}/`} element={<Page />} />
        ))}
        {Object.entries(BLOG_REDIRECTS).map(([from, to]) => (
          <Route key={from} path={`/blog/${from}/`} element={<Navigate to={`/blog/${to}/`} replace />} />
        ))}
        <Route path="/blog/catholic-feast-days/:feastSlug/" element={<CatholicFeastDateArticlePage />} />
        <Route path="/blog/saint-of-the-day/:dateSlug/" element={<SaintOfDayArticlePage />} />
        <Route path="/blog/:articleSlug/" element={<PopeArticlePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <MobileTabBar />
      <AdSenseLoader />
    </Suspense>
    </AppErrorBoundary>
  );
}

export function AppProviders({
  children,
  helmetContext,
}: {
  children: ReactNode;
  helmetContext?: object;
}) {
  return (
    <HelmetProvider context={helmetContext}>
      {/* Sitewide defaults. Helmet replaces index.html's tags once the app loads, so a page that
          sets none of its own would otherwise lose them; a page's own tag of the same name wins. */}
      <Helmet>
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Guide Catholic" />
        <meta property="og:image" content="https://guidecatholic.com/og-image.png?v=3" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://guidecatholic.com/og-image.png?v=3" />
      </Helmet>
      <Toaster />
      {children}
    </HelmetProvider>
  );
}

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
