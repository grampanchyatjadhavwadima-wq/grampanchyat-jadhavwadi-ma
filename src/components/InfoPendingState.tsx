import { FileClock, PhoneCall } from 'lucide-react';
import { PageId, PENDING_MESSAGE, VILLAGE_INFO } from '../data/panchayatData';

interface InfoPendingStateProps {
  title?: string;
  description?: string;
  onNavigate?: (page: PageId) => void;
}

export function InfoPendingState({
  title = PENDING_MESSAGE,
  description = 'अधिकृत कागदपत्रे व माहिती ग्रामपंचायत कार्यालयाकडून प्राप्त झाल्यानंतर येथे प्रसिद्ध केली जाईल.',
  onNavigate,
}: InfoPendingStateProps) {
  return (
    <div className="bg-white border border-[#E2DDD2] rounded-2xl px-6 py-10 md:px-10 md:py-12 text-center max-w-3xl mx-auto shadow-xs">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FFF3E8] text-[#D95B16] mb-5">
        <FileClock className="w-7 h-7" strokeWidth={1.6} />
      </div>
      <h3 className="text-xl md:text-2xl font-display text-[#0B4F3F] mb-3">
        {title}
      </h3>
      <p className="text-[15px] leading-relaxed text-[#54615B] max-w-xl mx-auto mb-7">
        {description}
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
        <a
          href={`tel:${VILLAGE_INFO.phone}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#0B4F3F] text-white font-medium hover:bg-[#0E6651] transition-colors whitespace-nowrap"
        >
          <PhoneCall className="w-4 h-4" />
          <span className="tabular-nums">संपर्क: {VILLAGE_INFO.phone}</span>
        </a>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center px-5 py-2.5 min-h-[44px] rounded-xl border border-[#E2DDD2] bg-[#FAF8F3] text-[#1B2420] font-medium hover:border-[#0B4F3F] hover:text-[#0B4F3F] transition-colors whitespace-nowrap cursor-pointer"
          >
            कार्यालयीन संपर्क माहिती
          </button>
        )}
      </div>
    </div>
  );
}
