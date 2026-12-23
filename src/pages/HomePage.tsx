import {
  ArrowRight,
  Bell,
  Building2,
  Droplets,
  FileText,
  GraduationCap,
  Landmark,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { CivicEmblem } from '../components/CivicEmblem';
import { SafeImage } from '../components/SafeImage';
import {
  OFFICIAL_MEMBERS,
  PageId,
  RELIGIOUS_PLACES,
  VILLAGE_IMAGES,
  VILLAGE_INFO,
} from '../data/panchayatData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const QUICK_SERVICES: {
  id: PageId;
  title: string;
  subtitle: string;
  icon: typeof FileText;
  accent: 'green' | 'saffron';
}[] = [
  {
    id: 'services',
    title: 'जन्म-मृत्यू व शासकीय दाखले',
    subtitle: 'नोंदणी व विविध दाखल्यांविषयी अधिकृत माहिती',
    icon: FileText,
    accent: 'saffron',
  },
  {
    id: 'gramsabha',
    title: 'ग्रामसभा माहिती व ठराव',
    subtitle: 'ग्रामसभा सूचना व ठरावांसाठी स्वतंत्र विभाग',
    icon: Users,
    accent: 'green',
  },
  {
    id: 'schemes',
    title: 'शासकीय योजना',
    subtitle: 'शासकीय लोककल्याणकारी योजनांची माहिती',
    icon: Building2,
    accent: 'green',
  },
  {
    id: 'water',
    title: 'पाणीपुरवठा विभाग',
    subtitle: 'पिण्याच्या पाण्याच्या सुविधेची माहिती',
    icon: Droplets,
    accent: 'green',
  },
  {
    id: 'sanitation',
    title: 'स्वच्छता अभियान',
    subtitle: 'गावातील स्वच्छता व कचरा व्यवस्थापन माहिती',
    icon: Sparkles,
    accent: 'saffron',
  },
  {
    id: 'contact',
    title: 'ग्रामपंचायत संपर्क',
    subtitle: 'कार्यालयीन मोबाईल व ई-मेल संपर्क',
    icon: Phone,
    accent: 'green',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* 1. Modern Split-Column Civic Hero */}
      <section className="relative bg-[#0B4F3F] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_12%_85%,rgba(217,91,22,0.22),transparent_42%),radial-gradient(circle_at_88%_15%,rgba(200,146,45,0.16),transparent_40%)]"
          aria-hidden="true"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-18 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Welcome Identity & Primary CTA */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-6">
                <CivicEmblem className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-full shadow-lg" />
                <div>
                  <p className="text-sm sm:text-[15px] font-medium text-[#FED7AA]">
                    {VILLAGE_INFO.welcomeMessage}
                  </p>
                  <p className="text-xs sm:text-sm text-[#D6E7E1] mt-1">
                    ता. {VILLAGE_INFO.taluka}, जि. {VILLAGE_INFO.district}, {VILLAGE_INFO.state}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-white leading-[1.18] text-balance tracking-tight">
                {VILLAGE_INFO.name}
              </h1>

              <p className="mt-4 text-base sm:text-[17px] text-[#E4F0EC] leading-relaxed max-w-xl">
                ग्रामपंचायतीचे अधिकृत डिजिटल माहिती केंद्र — गावाचा परिचय, पदाधिकारी, ग्रामसभा, शासकीय योजना व नागरिकांसाठी महत्त्वाच्या सेवा एकाच ठिकाणी.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#D95B16] text-white text-sm sm:text-[15px] font-medium hover:bg-[#B4470E] transition-colors cursor-pointer whitespace-nowrap shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>नागरिकांसाठी ऑनलाइन सेवा</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-white/10 text-white border border-white/30 text-sm sm:text-[15px] font-medium hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>ग्रामपंचायत परिचय</span>
                </button>
              </div>
            </div>

            {/* Right Column: Real Gram Panchayat Office Photograph */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden bg-[#083A2E] border border-white/15 shadow-2xl">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <SafeImage
                    src={VILLAGE_IMAGES.grampanchayatOffice}
                    alt="ग्रामपंचायत जाधववाडी मा. कार्यालय प्रत्यक्ष छायाचित्र"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-5 py-3.5 bg-[#083A2E]/95 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#D6E7E1]">
                  <span>ग्रामपंचायत कार्यालय · {VILLAGE_INFO.village}</span>
                  <span className="text-[#FED7AA] shrink-0">प्रत्यक्ष छायाचित्र</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Elevated Village Facts Strip */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="bg-white border border-[#E2DDD2] rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#ECE7DC]">
            <div className="p-6 sm:p-7">
              <p className="text-xs sm:text-sm text-[#54615B]">ग्रामपंचायत स्थापना</p>
              <p className="mt-1.5 font-display text-3xl text-[#0B4F3F] tabular-nums">
                {VILLAGE_INFO.establishedYear}
              </p>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-xs sm:text-sm text-[#54615B]">गावाची लोकसंख्या</p>
              <p className="mt-1.5 font-display text-3xl text-[#0B4F3F] tabular-nums">
                {VILLAGE_INFO.population}
              </p>
              <p className="text-xs text-[#54615B] mt-0.5">{VILLAGE_INFO.populationNote}</p>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-xs sm:text-sm text-[#54615B]">एकूण प्रभाग</p>
              <p className="mt-1.5 font-display text-3xl text-[#D95B16] tabular-nums">
                {VILLAGE_INFO.totalWards}
              </p>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-xs sm:text-sm text-[#54615B]">शैक्षणिक सुविधा</p>
              <p className="mt-1.5 font-display text-2xl sm:text-[26px] text-[#0B4F3F] tabular-nums">
                शाळा {VILLAGE_INFO.schoolCount} · अंगणवाडी {VILLAGE_INFO.anganwadiCount}
              </p>
              <p className="text-xs text-[#54615B] mt-0.5">जिल्हा परिषद शाळा व अंगणवाडी</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Office Bearers Showcase (Elevated 3-Column Civic Cards) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#D95B16] mb-1">
              ग्रामपंचायत प्रशासन
            </p>
            <h2 className="font-display text-3xl text-[#0B4F3F]">
              ग्रामपंचायत पदाधिकारी
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('members')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B4F3F] hover:text-[#D95B16] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>संपूर्ण माहिती पहा</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFICIAL_MEMBERS.map((member, index) => (
            <div
              key={member.id}
              className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <div
                className={`h-1.5 w-full ${
                  index === 0 ? 'bg-[#D95B16]' : index === 1 ? 'bg-[#C8922D]' : 'bg-[#0B4F3F]'
                }`}
                aria-hidden="true"
              />
              <div className="p-6 sm:p-7 flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-[#EAF3F0] text-[#0B4F3F] flex items-center justify-center font-display text-xl mb-5 tabular-nums">
                  ०{index + 1}
                </div>
                <p className="text-xs font-semibold text-[#D95B16]">
                  {member.role}
                </p>
                <h3 className="mt-1.5 font-display text-2xl text-[#1B2420]">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-[#54615B]">{member.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quick Service Shortcuts & Official Notice Bulletin */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 6 Citizen Service Shortcuts */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs font-semibold text-[#D95B16] mb-1">
                  नागरिक सेवा केंद्र
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#0B4F3F]">
                  महत्त्वाच्या सेवांसाठी शॉर्टकट
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {QUICK_SERVICES.map((item) => {
                const Icon = item.icon;
                const isSaffron = item.accent === 'saffron';
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group bg-white border border-[#E2DDD2] rounded-2xl p-5 text-left hover:border-[#0B4F3F] hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-start gap-4"
                  >
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl shrink-0 transition-colors ${
                        isSaffron
                          ? 'bg-[#FFF3E8] text-[#D95B16] group-hover:bg-[#D95B16] group-hover:text-white'
                          : 'bg-[#EAF3F0] text-[#0B4F3F] group-hover:bg-[#0B4F3F] group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg text-[#1B2420] group-hover:text-[#0B4F3F] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#54615B] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Official Notices Panel */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs font-semibold text-[#D95B16] mb-1">
                  अधिकृत प्रसारण
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#0B4F3F]">
                  सूचना व बातम्या
                </h2>
              </div>
            </div>

            <div className="bg-[#0B4F3F] text-white rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-md">
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/12 text-[#FED7AA] mb-5">
                  <Bell className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display text-2xl text-white mb-2.5">
                  माहिती लवकरच उपलब्ध होईल
                </h3>
                <p className="text-sm text-[#D6E7E1] leading-relaxed">
                  ग्रामपंचायतीच्या महत्त्वाच्या सूचना, ग्रामसभा ठराव, परिपत्रके व ताज्या बातम्या अधिकृतपणे जाहीर झाल्यावर येथे प्रसिद्ध केल्या जातील.
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#CCE0D8]">अधिकृत मोबाईल</span>
                  <a
                    href={`tel:${VILLAGE_INFO.phone}`}
                    className="font-semibold text-[#FED7AA] hover:text-white underline-offset-4 hover:underline tabular-nums"
                  >
                    {VILLAGE_INFO.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('notices')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-[#D95B16] text-white text-sm font-medium hover:bg-[#B4470E] transition-colors cursor-pointer"
                >
                  <span>सूचना व बातम्या पहा</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cultural & Educational Highlights Gallery Band */}
      <section className="bg-white border-y border-[#E2DDD2] mt-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs font-semibold text-[#D95B16] mb-1">
                गावाचा सांस्कृतिक व शैक्षणिक ठेवा
              </p>
              <h2 className="font-display text-3xl text-[#0B4F3F]">
                धार्मिक स्थळे व शैक्षणिक सुविधा
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl border border-[#E2DDD2] bg-[#FAF8F3] text-sm font-medium text-[#0B4F3F] hover:border-[#0B4F3F] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>संपूर्ण फोटो गॅलरी</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {RELIGIOUS_PLACES.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => onNavigate('religious')}
                className="group bg-[#FAF8F3] border border-[#E2DDD2] rounded-2xl overflow-hidden text-left hover:border-[#0B4F3F] hover:shadow-md transition-all flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF3F0]">
                  <SafeImage
                    src={place.image}
                    alt={place.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#D95B16] font-semibold mb-1.5">
                      <Landmark className="w-3.5 h-3.5" />
                      <span>{place.category}</span>
                    </div>
                    <h3 className="font-display text-xl text-[#1B2420] group-hover:text-[#0B4F3F]">
                      {place.name}
                    </h3>
                  </div>
                  <p
                    className={`mt-3 text-xs ${
                      place.isReal ? 'text-[#0B4F3F] font-medium' : 'text-[#54615B]'
                    }`}
                  >
                    {place.isReal
                      ? 'प्रत्यक्ष छायाचित्र'
                      : 'छायाचित्र प्रातिनिधिक स्वरूपाचे आहे'}
                  </p>
                </div>
              </button>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="group bg-[#FAF8F3] border border-[#E2DDD2] rounded-2xl overflow-hidden text-left hover:border-[#0B4F3F] hover:shadow-md transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF3F0]">
                <SafeImage
                  src={VILLAGE_IMAGES.school}
                  alt="जिल्हा परिषद प्राथमिक शाळा जाधववाडी मा. प्रत्यक्ष छायाचित्र"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#0B4F3F] font-semibold mb-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>शैक्षणिक सुविधा</span>
                  </div>
                  <h3 className="font-display text-xl text-[#1B2420] group-hover:text-[#0B4F3F]">
                    जिल्हा परिषद शाळा ({VILLAGE_INFO.schoolCount}) व अंगणवाडी ({VILLAGE_INFO.anganwadiCount})
                  </h3>
                </div>
                <p className="mt-3 text-xs text-[#0B4F3F] font-medium">
                  प्रत्यक्ष छायाचित्र
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 5b. School & Anganwadi Activities Real Photos */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#D95B16] mb-1">
              प्रत्यक्ष छायाचित्रे
            </p>
            <h2 className="font-display text-3xl text-[#0B4F3F]">
              शाळा व अंगणवाडी उपक्रम
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('education')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B4F3F] hover:text-[#D95B16] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>शिक्षण व अंगणवाडी विभाग पहा</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('education')}
            className="group bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden text-left hover:border-[#0B4F3F] hover:shadow-md transition-all flex flex-col cursor-pointer"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF3F0]">
              <SafeImage
                src={VILLAGE_IMAGES.anganwadiActivity1}
                alt="अंगणवाडीतील शैक्षणिक साहित्य व उपक्रम प्रत्यक्ष छायाचित्र"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl text-[#1B2420] group-hover:text-[#0B4F3F]">
                  शैक्षणिक साहित्य व उपक्रम
                </h3>
                <p className="mt-1.5 text-sm text-[#54615B] leading-relaxed">
                  अंगणवाडीतील शैक्षणिक तक्ते व खेळणी उपक्रमाचे प्रत्यक्ष छायाचित्र.
                </p>
              </div>
              <p className="mt-3 text-xs text-[#0B4F3F] font-medium">
                प्रत्यक्ष छायाचित्र
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('education')}
            className="group bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden text-left hover:border-[#0B4F3F] hover:shadow-md transition-all flex flex-col cursor-pointer"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF3F0]">
              <SafeImage
                src={VILLAGE_IMAGES.anganwadiActivity2}
                alt="अंगणवाडी मेळावा रांगोळी प्रत्यक्ष छायाचित्र"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl text-[#1B2420] group-hover:text-[#0B4F3F]">
                  मेळावा रांगोळी उपक्रम
                </h3>
                <p className="mt-1.5 text-sm text-[#54615B] leading-relaxed">
                  शारीरिक, बौद्धिक, सामाजिक व भावनिक विकास तसेच शाळा पूर्व तयारी दर्शवणारी मेळावा रांगोळी.
                </p>
              </div>
              <p className="mt-3 text-xs text-[#0B4F3F] font-medium">
                प्रत्यक्ष छायाचित्र
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 6. Clean Development & Sanitation Callout Banner */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#FFF3E8] border border-[#F0D5BC] rounded-2xl p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-[#F0D5BC] text-[#D95B16] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl text-[#0B4F3F]">
                स्वच्छता अभियान व विकासकामे
              </h2>
              <p className="text-sm text-[#4D5A54] mt-1">
                गावातील स्वच्छता, पाणीपुरवठा, ग्रामसभा व विकासकामांविषयी स्वतंत्र विभागांना भेट द्या.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('sanitation')}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-white border border-[#E2DDD2] text-sm font-medium text-[#0B4F3F] hover:border-[#0B4F3F] transition-colors cursor-pointer whitespace-nowrap"
            >
              स्वच्छता अभियान
            </button>
            <button
              type="button"
              onClick={() => onNavigate('development')}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#0B4F3F] text-white text-sm font-medium hover:bg-[#0E6651] transition-colors cursor-pointer whitespace-nowrap"
            >
              विकासकामे
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
