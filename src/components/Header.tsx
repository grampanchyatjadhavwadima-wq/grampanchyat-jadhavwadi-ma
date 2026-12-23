import { useState, useEffect } from 'react';
import { Menu, X, LayoutGrid, ChevronRight } from 'lucide-react';
import { CivicEmblem } from './CivicEmblem';
import {
  NAV_ROUTES,
  NavRoute,
  PageId,
  PRIMARY_NAV_IDS,
  VILLAGE_INFO,
} from '../data/panchayatData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const GROUP_ORDER: NavRoute['group'][] = [
  'मुख्य',
  'प्रशासन व विकास',
  'गाव व सुविधा',
  'नागरिक सेवा',
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [directoryOpen, setDirectoryOpen] = useState(false);

  useEffect(() => {
    setDirectoryOpen(false);
  }, [activePage]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDirectoryOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const primaryRoutes = PRIMARY_NAV_IDS.map(
    (id) => NAV_ROUTES.find((r) => r.id === id)!
  );

  const handleSelect = (id: PageId) => {
    onNavigate(id);
    setDirectoryOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2DDD2] shadow-[0_1px_12px_rgba(11,79,63,0.05)]">
      {/* Crisp Maharashtra tricolor accent stripe */}
      <div className="grid grid-cols-3 h-1 w-full" aria-hidden="true">
        <div className="bg-[#D95B16]" />
        <div className="bg-[#FAF8F3]" />
        <div className="bg-[#0B4F3F]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-[68px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Official Seal & Single-Line Brand Title */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F] rounded-lg"
        >
          <CivicEmblem className="w-9 h-9 md:w-11 md:h-11 shrink-0" />
          <span className="font-display text-lg md:text-[22px] font-normal text-[#0B4F3F] whitespace-nowrap shrink-0 leading-none">
            {VILLAGE_INFO.name}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links (Desktop) */}
        <nav
          aria-label="मुख्य नेव्हिगेशन"
          className="hidden lg:flex items-center gap-7"
        >
          {primaryRoutes.map((route) => {
            const isActive = activePage === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => handleSelect(route.id)}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B4F3F] ${
                  isActive
                    ? 'text-[#0B4F3F] font-semibold'
                    : 'text-[#54615B] hover:text-[#0B4F3F]'
                }`}
              >
                {route.shortLabel}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#D95B16] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Vibrant Saffron Directory Toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setDirectoryOpen((prev) => !prev)}
            aria-expanded={directoryOpen}
            aria-controls="all-departments-panel"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl bg-[#D95B16] text-white text-xs md:text-sm font-medium hover:bg-[#B4470E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F]"
          >
            {directoryOpen ? (
              <>
                <X className="w-4 h-4 shrink-0" />
                <span>बंद करा</span>
              </>
            ) : (
              <>
                <LayoutGrid className="w-4 h-4 shrink-0 hidden sm:block" />
                <Menu className="w-4 h-4 shrink-0 sm:hidden" />
                <span>सर्व विभाग</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Organized Directory of All 14 Departments */}
      {directoryOpen && (
        <div
          id="all-departments-panel"
          className="absolute inset-x-0 top-full bg-[#FAF8F3] border-b border-[#E2DDD2] shadow-xl max-h-[82vh] overflow-y-auto"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-9">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E2DDD2]">
              <div>
                <h2 className="font-display text-2xl text-[#0B4F3F]">
                  ग्रामपंचायतीचे सर्व विभाग
                </h2>
                <p className="text-xs md:text-sm text-[#54615B] mt-0.5">
                  ता. {VILLAGE_INFO.taluka}, जि. {VILLAGE_INFO.district} · एकूण १४ विभाग
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                className="text-sm font-medium text-[#54615B] hover:text-[#0B4F3F] px-3.5 py-2 min-h-[40px] rounded-xl hover:bg-white border border-transparent hover:border-[#E2DDD2] transition-colors cursor-pointer whitespace-nowrap"
              >
                बंद करा
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {GROUP_ORDER.map((group) => {
                const items = NAV_ROUTES.filter((r) => r.group === group);
                return (
                  <div
                    key={group}
                    className="bg-white border border-[#E2DDD2] rounded-2xl p-4"
                  >
                    <h3 className="text-xs font-semibold text-[#D95B16] tracking-wide mb-3 px-2 pb-2 border-b border-[#F0ECE2]">
                      {group}
                    </h3>
                    <ul className="space-y-1">
                      {items.map((item) => {
                        const isActive = activePage === item.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleSelect(item.id)}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 min-h-[44px] rounded-xl text-left text-sm transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#EAF3F0] text-[#0B4F3F] font-semibold'
                                  : 'text-[#1B2420] hover:bg-[#FAF8F3] hover:text-[#0B4F3F]'
                              }`}
                            >
                              <span className="truncate">{item.label}</span>
                              <ChevronRight className="w-4 h-4 shrink-0 text-[#8A9590]" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
