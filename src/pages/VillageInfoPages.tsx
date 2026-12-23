import { useState, useEffect } from 'react';
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Landmark,
  Mail,
  MapPin,
  Phone,
  X,
  ZoomIn,
} from 'lucide-react';
import { CivicEmblem } from '../components/CivicEmblem';
import { InfoPendingState } from '../components/InfoPendingState';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import {
  GALLERY_ITEMS,
  GalleryItem,
  OFFICIAL_MEMBERS,
  PageId,
  PENDING_MESSAGE,
  RELIGIOUS_PLACES,
  VILLAGE_IMAGES,
  VILLAGE_INFO,
} from '../data/panchayatData';

interface PageProps {
  onNavigate: (page: PageId) => void;
}

/* 1. ग्रामपंचायत परिचय */
export function AboutPage({ onNavigate }: PageProps) {
  const details = [
    { label: 'ग्रामपंचायत', value: VILLAGE_INFO.name },
    { label: 'गाव', value: VILLAGE_INFO.village },
    { label: 'तालुका', value: VILLAGE_INFO.taluka },
    { label: 'जिल्हा', value: VILLAGE_INFO.district },
    { label: 'राज्य', value: VILLAGE_INFO.state },
    { label: 'ग्रामपंचायत स्थापना', value: VILLAGE_INFO.establishedYear },
    {
      label: 'गावाची लोकसंख्या',
      value: `${VILLAGE_INFO.population} (${VILLAGE_INFO.populationNote})`,
    },
    { label: 'एकूण प्रभाग', value: VILLAGE_INFO.totalWards },
    { label: 'जिल्हा परिषद शाळा', value: VILLAGE_INFO.schoolCount },
    { label: 'अंगणवाडी', value: VILLAGE_INFO.anganwadiCount },
  ];

  return (
    <div>
      <PageHeader
        title="ग्रामपंचायत परिचय"
        subtitle={`${VILLAGE_INFO.name}, ता. ${VILLAGE_INFO.taluka}, जि. ${VILLAGE_INFO.district} यांची मूलभूत व अधिकृत माहिती.`}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs flex flex-col">
            <div className="aspect-[16/9] w-full bg-[#EAF3F0] overflow-hidden">
              <SafeImage
                src={VILLAGE_IMAGES.grampanchayatOffice}
                alt="ग्रामपंचायत जाधववाडी मा. कार्यालय प्रत्यक्ष छायाचित्र"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#0B4F3F] mb-2.5">
                  {VILLAGE_INFO.welcomeMessage}
                </h2>
                <p className="text-[15px] text-[#3F4D47] leading-relaxed">
                  ग्रामपंचायत जाधववाडी मा. ही सोलापूर जिल्ह्यातील माढा तालुक्यात स्थित आहे. सन {VILLAGE_INFO.establishedYear} मध्ये स्थापन झालेल्या या ग्रामपंचायतीमध्ये एकूण {VILLAGE_INFO.totalWards} प्रभाग असून {VILLAGE_INFO.populationNote} गावाची लोकसंख्या {VILLAGE_INFO.population} आहे.
                </p>
              </div>
              <p className="mt-5 text-xs text-[#54615B]">
                वरील छायाचित्र ग्रामपंचायत जाधववाडी मा. कार्यालयाचे प्रत्यक्ष छायाचित्र आहे.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E2DDD2] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col">
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#ECE7DC]">
              <CivicEmblem className="w-12 h-12 shrink-0" />
              <div>
                <h2 className="font-display text-xl text-[#0B4F3F]">
                  संक्षिप्त माहिती तक्ता
                </h2>
                <p className="text-xs text-[#54615B]">उपलब्ध अधिकृत तपशील</p>
              </div>
            </div>

            <dl className="divide-y divide-[#F0ECE2] text-sm flex-1">
              {details.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-[#54615B] shrink-0">{row.label}</dt>
                  <dd className="font-semibold text-[#1B2420] text-right tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <InfoPendingState
          title="गावाचा सविस्तर इतिहास व क्षेत्रफळ"
          description="गावाचे भौगोलिक क्षेत्रफळ, नकाशा, सीमा व ऐतिहासिक पार्श्वभूमी यासंबंधी अधिक अधिकृत माहिती लवकरच उपलब्ध होईल."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

/* 2. सरपंच व पदाधिकारी */
export function MembersPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="सरपंच व पदाधिकारी"
        subtitle={`${VILLAGE_INFO.name} चे सध्याचे सरपंच, उपसरपंच व ग्रामपंचायत अधिकारी यांची अधिकृत माहिती.`}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {OFFICIAL_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div
                  className={`h-1.5 w-full ${
                    index === 0 ? 'bg-[#D95B16]' : index === 1 ? 'bg-[#C8922D]' : 'bg-[#0B4F3F]'
                  }`}
                  aria-hidden="true"
                />
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#F0ECE2]">
                    <span className="text-xs font-semibold text-[#D95B16]">
                      {member.role}
                    </span>
                    <span className="font-display text-lg text-[#0B4F3F] tabular-nums">
                      ०{index + 1}
                    </span>
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-[#EAF3F0] border border-[#D4E4DE] flex items-center justify-center mb-5 text-[#0B4F3F]">
                    <Building2 className="w-7 h-7" strokeWidth={1.6} />
                  </div>

                  <h2 className="font-display text-2xl text-[#1B2420] leading-snug">
                    {member.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#54615B]">{member.note}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. शिक्षण व अंगणवाडी */
export function EducationPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="शिक्षण व अंगणवाडी"
        subtitle="गावातील जिल्हा परिषद शाळा आणि अंगणवाडी केंद्रांची अधिकृत माहिती."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Zilla Parishad School Card */}
          <article className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs flex flex-col">
            <div className="aspect-[4/3] w-full bg-[#EAF3F0] overflow-hidden">
              <SafeImage
                src={VILLAGE_IMAGES.school}
                alt="जिल्हा परिषद प्राथमिक शाळा जाधववाडी मा. प्रत्यक्ष छायाचित्र"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF3F0] text-[#0B4F3F] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <span className="text-xs font-semibold text-[#D95B16]">
                    प्राथमिक शिक्षण
                  </span>
                </div>
                <h2 className="font-display text-2xl text-[#0B4F3F] tabular-nums">
                  जिल्हा परिषद शाळा – {VILLAGE_INFO.schoolCount}
                </h2>
                <p className="mt-2 text-sm text-[#54615B] leading-relaxed">
                  जि.प. प्राथमिक शाळा, जाधववाडी (मा.), ता. माढा, जि. सोलापूर. वर्गसंख्या, शिक्षकवृंद व वेळेसंबंधी अधिक माहिती लवकरच उपलब्ध होईल.
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-[#F0ECE2] text-xs font-medium text-[#0B4F3F]">
                प्रत्यक्ष छायाचित्र
              </p>
            </div>
          </article>

          {/* Anganwadi Card */}
          <article className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs flex flex-col">
            <div className="aspect-[4/3] w-full bg-[#EAF3F0] overflow-hidden">
              <SafeImage
                src={VILLAGE_IMAGES.anganwadi}
                alt="अंगणवाडी क्र. १ जाधववाडी मा. प्रत्यक्ष छायाचित्र"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#D95B16] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <span className="text-xs font-semibold text-[#D95B16]">
                    बालविकास व पोषण
                  </span>
                </div>
                <h2 className="font-display text-2xl text-[#0B4F3F] tabular-nums">
                  अंगणवाडी – {VILLAGE_INFO.anganwadiCount} (अंगणवाडी क्र. १)
                </h2>
                <p className="mt-2 text-sm text-[#54615B] leading-relaxed">
                  एकात्मिक बालविकास सेवा योजना प्रकल्प माढा अंतर्गत अंगणवाडी क्र. १ चे प्रत्यक्ष छायाचित्र. दोन्ही केंद्रांचे वेळापत्रक व सेविका माहिती लवकरच उपलब्ध होईल.
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-[#F0ECE2] text-xs font-medium text-[#0B4F3F]">
                प्रत्यक्ष छायाचित्र (अंगणवाडी क्र. १)
              </p>
            </div>
          </article>
        </div>

        <section className="space-y-6">
          <div className="border-b border-[#E2DDD2] pb-4">
            <p className="text-xs font-semibold text-[#D95B16] mb-1">
              प्रत्यक्ष छायाचित्रे
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#0B4F3F]">
              शाळा व अंगणवाडी उपक्रम
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <figure className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs flex flex-col">
              <div className="aspect-[4/3] w-full bg-[#EAF3F0] overflow-hidden">
                <SafeImage
                  src={VILLAGE_IMAGES.anganwadiActivity1}
                  alt="अंगणवाडीतील शैक्षणिक साहित्य व उपक्रम प्रत्यक्ष छायाचित्र"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl text-[#0B4F3F]">
                    शैक्षणिक साहित्य व उपक्रम
                  </h3>
                  <p className="mt-1.5 text-sm text-[#54615B] leading-relaxed">
                    अंगणवाडीतील शैक्षणिक तक्ते व खेळणी उपक्रमाचे प्रत्यक्ष छायाचित्र.
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#F0ECE2] text-xs font-medium text-[#0B4F3F]">
                  प्रत्यक्ष छायाचित्र
                </p>
              </figcaption>
            </figure>

            <figure className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs flex flex-col">
              <div className="aspect-[4/3] w-full bg-[#EAF3F0] overflow-hidden">
                <SafeImage
                  src={VILLAGE_IMAGES.anganwadiActivity2}
                  alt="अंगणवाडी मेळावा रांगोळी प्रत्यक्ष छायाचित्र"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl text-[#0B4F3F]">
                    मेळावा रांगोळी उपक्रम
                  </h3>
                  <p className="mt-1.5 text-sm text-[#54615B] leading-relaxed">
                    शारीरिक, बौद्धिक, सामाजिक व भावनिक विकास तसेच शाळा पूर्व तयारी दर्शवणारी मेळावा रांगोळी.
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#F0ECE2] text-xs font-medium text-[#0B4F3F]">
                  प्रत्यक्ष छायाचित्र
                </p>
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
    </div>
  );
}

/* 4. गावातील धार्मिक स्थळे */
export function ReligiousPlacesPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="गावातील धार्मिक स्थळे"
        subtitle="जाधववाडी मा. येथील प्रमुख धार्मिक श्रद्धास्थाने व मंदिरांची माहिती."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {RELIGIOUS_PLACES.map((place) => (
            <article
              key={place.id}
              className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-[#EAF3F0] overflow-hidden">
                <SafeImage
                  src={place.image}
                  alt={place.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D95B16] mb-1.5">
                    <Landmark className="w-3.5 h-3.5" />
                    <span>{place.category}</span>
                  </div>
                  <h2 className="font-display text-2xl text-[#0B4F3F]">
                    {place.name}
                  </h2>
                  <p className="mt-2.5 text-[15px] text-[#3F4D47] leading-relaxed">
                    {place.note}
                  </p>
                </div>
                <p
                  className={`mt-5 pt-3 border-t border-[#F0ECE2] text-xs ${
                    place.isReal ? 'text-[#0B4F3F] font-medium' : 'text-[#54615B]'
                  }`}
                >
                  {place.isReal
                    ? 'प्रत्यक्ष छायाचित्र'
                    : 'छायाचित्र प्रातिनिधिक स्वरूपाचे आहे.'}
                </p>
              </div>
            </article>
          ))}
        </div>

        <InfoPendingState
          title="धार्मिक उत्सव व कार्यक्रम वेळापत्रक"
          description="गावातील यात्रा, कीर्तन, सप्ताह व इतर धार्मिक कार्यक्रमांचे वेळापत्रक लवकरच उपलब्ध होईल."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

/* 5. फोटो गॅलरी */
const GALLERY_CATEGORIES = [
  'सर्व',
  'ग्रामपंचायत कार्यालय',
  'धार्मिक स्थळे',
  'शैक्षणिक सुविधा',
] as const;

export function GalleryPage({ onNavigate }: PageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>('सर्व');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered =
    selectedCategory === 'सर्व'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === selectedCategory);

  return (
    <div>
      <PageHeader
        title="फोटो गॅलरी"
        subtitle="ग्रामपंचायत कार्यालय, धार्मिक स्थळे, जिल्हा परिषद शाळा आणि अंगणवाडीची प्रत्यक्ष छायाचित्रे."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div
          role="tablist"
          aria-label="फोटो गॅलरी विभाग"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2DDD2] rounded-2xl shadow-xs"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 min-h-[40px] rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0B4F3F] text-white'
                    : 'text-[#54615B] hover:text-[#0B4F3F] hover:bg-[#FAF8F3]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#0B4F3F] font-medium">
          गॅलरीतील सर्व छायाचित्रे ग्रामपंचायत जाधववाडी मा. येथील प्रत्यक्ष छायाचित्रे आहेत.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-[#E2DDD2] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative block w-full aspect-[16/10] overflow-hidden bg-[#EAF3F0] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#0B4F3F]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                    item.id === 'g-anganwadi' ||
                    item.id === 'g-office' ||
                    item.id === 'g-activity-1'
                      ? 'object-top'
                      : 'object-center'
                  }`}
                />
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#083A2E]/85 text-white text-xs font-medium opacity-95 group-hover:bg-[#D95B16] transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>मोठे पहा</span>
                </span>
              </button>
              <figcaption className="p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#D95B16] mb-1">
                  {item.category}
                </p>
                <h2 className="font-display text-xl text-[#0B4F3F]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#54615B] leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#06221B]/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#E2DDD2]"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#ECE7DC]">
              <div>
                <h3 className="font-display text-xl text-[#0B4F3F]">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-[#D95B16] font-medium">
                  {lightboxItem.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="बंद करा"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#E2DDD2] bg-[#FAF8F3] text-sm text-[#1B2420] hover:border-[#0B4F3F] cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>बंद करा</span>
              </button>
            </div>
            <div className="bg-[#0A1814] flex items-center justify-center max-h-[70vh] overflow-hidden">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                className="w-full max-h-[70vh] object-contain"
              />
            </div>
            <p className="px-6 py-3.5 text-sm text-[#54615B] border-t border-[#ECE7DC]">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* 6. संपर्क */
export function ContactPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="संपर्क"
        subtitle={`${VILLAGE_INFO.officeName}, ता. ${VILLAGE_INFO.taluka}, जि. ${VILLAGE_INFO.district} यांची अधिकृत संपर्क माहिती.`}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3F0] text-[#0B4F3F] flex items-center justify-center mb-5">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl text-[#0B4F3F] mb-2">
              कार्यालयीन पत्ता
            </h2>
            <p className="text-[15px] text-[#1B2420] leading-relaxed">
              {VILLAGE_INFO.officeName}
              <br />
              ता. {VILLAGE_INFO.taluka}, जि. {VILLAGE_INFO.district}
              <br />
              {VILLAGE_INFO.state}
            </p>
          </div>

          <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#FFF3E8] text-[#D95B16] flex items-center justify-center mb-5">
              <Phone className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl text-[#0B4F3F] mb-2">
              मोबाईल क्रमांक
            </h2>
            <a
              href={`tel:${VILLAGE_INFO.phone}`}
              className="text-xl font-semibold text-[#1B2420] hover:text-[#D95B16] underline-offset-4 hover:underline tabular-nums block"
            >
              {VILLAGE_INFO.phone}
            </a>
            <p className="mt-2 text-xs text-[#54615B]">
              थेट संपर्क साधण्यासाठी क्रमांकावर क्लिक करा.
            </p>
          </div>

          <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3F0] text-[#0B4F3F] flex items-center justify-center mb-5">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl text-[#0B4F3F] mb-2">
              अधिकृत ई-मेल
            </h2>
            <a
              href={`mailto:${VILLAGE_INFO.email}`}
              className="text-[15px] font-medium text-[#1B2420] hover:text-[#D95B16] underline-offset-4 hover:underline break-all block"
            >
              {VILLAGE_INFO.email}
            </a>
            <p className="mt-2 text-xs text-[#54615B]">
              पत्रव्यवहार व माहितीसाठी ई-मेलचा वापर करा.
            </p>
          </div>
        </div>

        <div className="bg-[#FFF3E8] border border-[#F0D5BC] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl text-[#0B4F3F]">
              कार्यालयीन कामकाजाची वेळ
            </h2>
            <p className="mt-1.5 text-sm text-[#4D5A54]">
              {PENDING_MESSAGE} · दाखले व शासकीय सेवांविषयी माहितीसाठी नागरिक सेवा विभाग पहा.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-xl bg-[#0B4F3F] text-white text-sm font-medium hover:bg-[#0E6651] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            नागरिक सेवा पहा
          </button>
        </div>
      </div>
    </div>
  );
}
