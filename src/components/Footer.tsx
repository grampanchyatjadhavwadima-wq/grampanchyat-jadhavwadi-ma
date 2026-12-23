import { Mail, MapPin, Phone } from 'lucide-react';
import { CivicEmblem } from './CivicEmblem';
import { NAV_ROUTES, PageId, VILLAGE_INFO } from '../data/panchayatData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const adminLinks = NAV_ROUTES.slice(0, 7);
  const citizenLinks = NAV_ROUTES.slice(7);

  return (
    <footer className="bg-[#083A2E] text-white mt-auto">
      {/* Saffron-gold civic trim */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#D95B16] via-[#C8922D] to-[#0E6651]"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Official Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <CivicEmblem className="w-12 h-12 shrink-0" />
              <div>
                <h2 className="font-display text-xl text-white leading-snug">
                  {VILLAGE_INFO.name}
                </h2>
                <p className="text-xs text-[#CCE0D8] mt-0.5">
                  ता. {VILLAGE_INFO.taluka}, जि. {VILLAGE_INFO.district}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#D6E7E1] leading-relaxed">
              नागरिकांसाठी पारदर्शक, विश्वासार्ह व अधिकृत डिजिटल माहिती केंद्र.
            </p>
            <p className="text-xs text-[#FCD34D] mt-4 tabular-nums">
              स्थापना: {VILLAGE_INFO.establishedYear} · एकूण प्रभाग: {VILLAGE_INFO.totalWards}
            </p>
          </div>

          {/* Column 2: Admin & Village Links */}
          <div>
            <h3 className="text-sm font-semibold text-white pb-2.5 mb-3.5 border-b border-white/15">
              मुख्य व प्रशासन विभाग
            </h3>
            <ul className="space-y-1.5">
              {adminLinks.map((route) => (
                <li key={route.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route.id)}
                    className="text-sm text-[#D6E7E1] hover:text-[#FED7AA] underline-offset-4 hover:underline transition-colors cursor-pointer text-left py-1"
                  >
                    {route.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services & Facilities Links */}
          <div>
            <h3 className="text-sm font-semibold text-white pb-2.5 mb-3.5 border-b border-white/15">
              सुविधा व नागरिक सेवा
            </h3>
            <ul className="space-y-1.5">
              {citizenLinks.map((route) => (
                <li key={route.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route.id)}
                    className="text-sm text-[#D6E7E1] hover:text-[#FED7AA] underline-offset-4 hover:underline transition-colors cursor-pointer text-left py-1"
                  >
                    {route.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact Card */}
          <div className="bg-white/5 border border-white/12 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white pb-2.5 mb-3.5 border-b border-white/15">
              कार्यालयीन संपर्क
            </h3>
            <ul className="space-y-3.5 text-sm text-[#DCEBE5]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#FDBA74]" />
                <span>
                  {VILLAGE_INFO.officeName}
                  <br />
                  ता. {VILLAGE_INFO.taluka}, जि. {VILLAGE_INFO.district}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#FDBA74]" />
                <a
                  href={`tel:${VILLAGE_INFO.phone}`}
                  className="hover:text-white underline-offset-4 hover:underline tabular-nums"
                >
                  {VILLAGE_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 shrink-0 mt-1 text-[#FDBA74]" />
                <a
                  href={`mailto:${VILLAGE_INFO.email}`}
                  className="hover:text-white underline-offset-4 hover:underline break-all"
                >
                  {VILLAGE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BFD5CD]">
          <p>© {VILLAGE_INFO.name}, ता. {VILLAGE_INFO.taluka}, जि. {VILLAGE_INFO.district}. सर्व हक्क राखीव.</p>
          <p>ग्रामपंचायतीचे अधिकृत डिजिटल माहिती केंद्र</p>
        </div>
      </div>
    </footer>
  );
}
