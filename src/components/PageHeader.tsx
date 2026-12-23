import { ChevronRight } from 'lucide-react';
import { PageId } from '../data/panchayatData';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  onNavigate: (page: PageId) => void;
}

export function PageHeader({ title, subtitle, onNavigate }: PageHeaderProps) {
  return (
    <section className="relative bg-[#0B4F3F] text-white overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(217,91,22,0.18),transparent_48%)]"
        aria-hidden="true"
      />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-13">
        <nav
          aria-label="पृष्ठ मार्ग"
          className="flex items-center gap-1.5 text-xs md:text-sm text-[#D6E7E1] mb-3.5"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
          >
            मुख्यपृष्ठ
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#FDBA74]" aria-hidden="true" />
          <span className="text-[#FED7AA] font-medium truncate">{title}</span>
        </nav>
        <h1 className="text-3xl md:text-4xl lg:text-[42px] font-display text-white tracking-tight text-balance leading-tight">
          {title}
        </h1>
        <p className="mt-3 text-[15px] md:text-base text-[#E2EFEA] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-[#D95B16] via-[#C8922D] to-[#0E6651]" aria-hidden="true" />
    </section>
  );
}
