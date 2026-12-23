import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NAV_ROUTES, PageId } from './data/panchayatData';
import {
  DevelopmentPage,
  GramSabhaPage,
  NoticesPage,
  SanitationPage,
  SchemesPage,
  ServicesPage,
  WaterSupplyPage,
} from './pages/CivicServicePages';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  EducationPage,
  GalleryPage,
  MembersPage,
  ReligiousPlacesPage,
} from './pages/VillageInfoPages';

const VALID_PAGES = new Set<PageId>(NAV_ROUTES.map((r) => r.id));

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? readPageFromHash() : 'home'
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'members':
        return <MembersPage onNavigate={handleNavigate} />;
      case 'gramsabha':
        return <GramSabhaPage onNavigate={handleNavigate} />;
      case 'schemes':
        return <SchemesPage onNavigate={handleNavigate} />;
      case 'development':
        return <DevelopmentPage onNavigate={handleNavigate} />;
      case 'water':
        return <WaterSupplyPage onNavigate={handleNavigate} />;
      case 'sanitation':
        return <SanitationPage onNavigate={handleNavigate} />;
      case 'education':
        return <EducationPage onNavigate={handleNavigate} />;
      case 'religious':
        return <ReligiousPlacesPage onNavigate={handleNavigate} />;
      case 'gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case 'notices':
        return <NoticesPage onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1B2420]">
      <Header activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
