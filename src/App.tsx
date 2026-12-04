import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { isLang, type Lang } from './i18n/translations';
import { LanguageProvider } from './i18n/LanguageContext';
import { initYandexMetrica, trackPageView } from './lib/analytics';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { QuoteModal } from './components/QuoteModal';
import { HomePage } from './pages/HomePage';
import { LiveDemoPage } from './pages/LiveDemoPage';
import { SpaceBasePage } from './pages/SpaceBasePage';
import { AgriSensePage } from './pages/AgriSensePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { PartnersPage } from './pages/PartnersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { NewsPage } from './pages/NewsPage';
import { CareersPage } from './pages/CareersPage';
import { AdminCmsPage } from './pages/AdminCmsPage';

const LanguageShell: React.FC = () => {
  const { lang: paramLang } = useParams<{ lang: string }>();
  const location = useLocation();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteTopic, setQuoteTopic] = useState<string | undefined>(undefined);

  const valid = isLang(paramLang);
  const lang: Lang = valid ? paramLang : 'ru';
  const isDemoRoute = location.pathname.endsWith('/demo');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    trackPageView(location.pathname + location.search, document.title);
  }, [location.pathname, location.search]);

  if (!valid) {
    return <Navigate to="/ru/" replace />;
  }

  return (
    <LanguageProvider
      lang={lang}
      onOpenQuote={(topic) => {
        setQuoteTopic(topic);
        setQuoteOpen(true);
      }}
    >
      {isDemoRoute ? (
        <Outlet />
      ) : (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <FloatingWidgets />
        </div>
      )}
      <QuoteModal
        open={quoteOpen}
        topic={quoteTopic}
        onClose={() => setQuoteOpen(false)}
      />
    </LanguageProvider>
  );
};

export const App: React.FC = () => {
  useEffect(() => {
    initYandexMetrica();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/ru/" replace />} />
        <Route path="/admin" element={<AdminCmsPage />} />
        <Route path="/:lang" element={<LanguageShell />}>
          <Route index element={<HomePage />} />
          <Route path="demo" element={<LiveDemoPage />} />
          <Route path="products" element={<Navigate to="spacebase" replace />} />
          <Route path="products/spacebase" element={<SpaceBasePage />} />
          <Route path="solutions" element={<Navigate to="agrisense" replace />} />
          <Route path="solutions/agrisense" element={<AgriSensePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="partners" element={<PartnersPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="*" element={<Navigate to="" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/ru/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
