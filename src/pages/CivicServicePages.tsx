import { useState } from 'react';
import {
  Droplets,
  FileText,
  Sparkles,
} from 'lucide-react';
import { InfoPendingState } from '../components/InfoPendingState';
import { PageHeader } from '../components/PageHeader';
import {
  CERTIFICATE_CATEGORIES,
  PageId,
  PENDING_MESSAGE,
  VILLAGE_INFO,
} from '../data/panchayatData';

interface PageProps {
  onNavigate: (page: PageId) => void;
}

/* 1. ग्रामसभा माहिती */
export function GramSabhaPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="ग्रामसभा माहिती"
        subtitle="ग्रामसभा सूचना, बैठकांचे वेळापत्रक व मंजूर ठराव प्रसिद्ध करण्यासाठी अधिकृत विभाग."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 shadow-xs">
            <h2 className="font-display text-2xl text-[#0B4F3F] mb-2">
              पुढील ग्रामसभा सूचना
            </h2>
            <p className="text-sm text-[#54615B] leading-relaxed">
              {PENDING_MESSAGE}. आगामी ग्रामसभेची तारीख, वेळ व विषयपत्रिका ग्रामपंचायत कार्यालयामार्फत जाहीर झाल्यावर येथे प्रसिद्ध केली जाईल.
            </p>
          </div>
          <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 shadow-xs">
            <h2 className="font-display text-2xl text-[#0B4F3F] mb-2">
              मंजूर ग्रामसभा ठराव
            </h2>
            <p className="text-sm text-[#54615B] leading-relaxed">
              {PENDING_MESSAGE}. मागील ग्रामसभांमधील अधिकृत ठराव व इतिवृत्त प्राप्त झाल्यानंतर येथे उपलब्ध करून दिले जातील.
            </p>
          </div>
        </div>

        <InfoPendingState
          title="ग्रामसभा अभिलेख विभाग"
          description="ग्रामसभा उपस्थिती, चर्चासत्रे व मंजूर ठरावांच्या प्रती लवकरच येथे प्रसिद्ध केल्या जातील."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

/* 2. शासकीय योजना */
export function SchemesPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="शासकीय योजना"
        subtitle="केंद्र शासन व महाराष्ट्र शासनाच्या ग्रामपातळीवरील विविध योजनांविषयी अधिकृत माहिती."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <InfoPendingState
          title="शासकीय योजनांची यादी व तपशील"
          description="ग्रामपंचायत जाधववाडी मा. अंतर्गत सध्या सुरू असलेल्या शासकीय योजना, पात्रता निकष व अर्ज प्रक्रियेबाबत अधिकृत माहिती लवकरच उपलब्ध होईल."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

/* 3. विकासकामे */
export function DevelopmentPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="विकासकामे"
        subtitle="गावातील मंजूर, सुरू असलेली आणि पूर्ण झालेली विकासकामे व त्यांची छायाचित्रे."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <InfoPendingState
          title="विकासकामांची माहिती व छायाचित्रे"
          description="गावातील रस्ते, गटारी, पाणीपुरवठा, पथदिवे व इतर विकासकामांचा वर्षनिहाय तपशील व प्रत्यक्ष छायाचित्रे लवकरच उपलब्ध होतील."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

/* 4. पाणीपुरवठा */
export function WaterSupplyPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="पाणीपुरवठा"
        subtitle="गावातील पिण्याच्या पाण्याची व्यवस्था, वेळापत्रक व देखभालीविषयी माहिती."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 sm:p-8 shadow-xs flex items-start gap-5">
          <div className="w-13 h-13 rounded-2xl bg-[#EAF3F0] text-[#0B4F3F] flex items-center justify-center shrink-0">
            <Droplets className="w-6 h-6" strokeWidth={1.7} />
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#0B4F3F] mb-2">
              पाणीपुरवठा वेळापत्रक व देखभाल
            </h2>
            <p className="text-[15px] text-[#54615B] leading-relaxed">
              प्रभागनिहाय पाणीपुरवठ्याची वेळ, पाण्याची टाकी व पाणीपुरवठा योजनेविषयी अधिकृत माहिती लवकरच उपलब्ध होईल. अधिक माहितीसाठी कृपया ग्रामपंचायत कार्यालयाशी संपर्क साधावा.
            </p>
          </div>
        </div>

        <InfoPendingState onNavigate={onNavigate} />
      </div>
    </div>
  );
}

/* 5. स्वच्छता अभियान */
export function SanitationPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="स्वच्छता अभियान"
        subtitle="गावातील स्वच्छता उपक्रम, कचरा व्यवस्थापन व जनजागृती माहिती."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div className="bg-white border border-[#E2DDD2] rounded-2xl p-7 sm:p-8 shadow-xs flex items-start gap-5">
          <div className="w-13 h-13 rounded-2xl bg-[#FFF3E8] text-[#D95B16] flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6" strokeWidth={1.7} />
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#0B4F3F] mb-2">
              स्वच्छ व सुंदर जाधववाडी मा.
            </h2>
            <p className="text-[15px] text-[#54615B] leading-relaxed">
              गावातील स्वच्छता मोहिम, घंटागाडी वेळापत्रक, ओला-सुका कचरा संकलन व स्वच्छता अभियानातील सहभागी उपक्रमांची अधिकृत माहिती लवकरच उपलब्ध होईल.
            </p>
          </div>
        </div>

        <InfoPendingState onNavigate={onNavigate} />
      </div>
    </div>
  );
}

/* 6. सूचना व बातम्या */
export function NoticesPage({ onNavigate }: PageProps) {
  return (
    <div>
      <PageHeader
        title="सूचना व बातम्या"
        subtitle="ग्रामपंचायतीच्या महत्त्वाच्या जाहीर सूचना, परिपत्रके व ताज्या बातम्या."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <InfoPendingState
          title="सध्या नवीन सूचना उपलब्ध नाहीत"
          description="ग्रामपंचायत कार्यालयाकडून अधिकृत सूचना, निविदा किंवा बातम्या प्रसिद्ध होताच येथे तारखेसह दाखविल्या जातील."
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

/* 7. नागरिकांसाठी ऑनलाइन सेवा */
type ServiceTab = 'certificates' | 'resolutions';

export function ServicesPage({ onNavigate }: PageProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>('certificates');

  return (
    <div>
      <PageHeader
        title="नागरिकांसाठी ऑनलाइन सेवा"
        subtitle="जन्म-मृत्यू नोंदणी, विविध शासकीय दाखले व ग्रामसभा ठराव विषयी माहिती."
        onNavigate={onNavigate}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div
          role="tablist"
          aria-label="नागरिक सेवा विभाग"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2DDD2] rounded-2xl shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certificates'}
            onClick={() => setActiveTab('certificates')}
            className={`px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'certificates'
                ? 'bg-[#0B4F3F] text-white'
                : 'text-[#54615B] hover:text-[#0B4F3F] hover:bg-[#FAF8F3]'
            }`}
          >
            जन्म-मृत्यू व शासकीय दाखले
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'resolutions'}
            onClick={() => setActiveTab('resolutions')}
            className={`px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'resolutions'
                ? 'bg-[#0B4F3F] text-white'
                : 'text-[#54615B] hover:text-[#0B4F3F] hover:bg-[#FAF8F3]'
            }`}
          >
            ग्रामसभा ठराव व सूचना
          </button>
        </div>

        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CERTIFICATE_CATEGORIES.map((cert) => (
                <div
                  key={cert.title}
                  className="bg-white border border-[#E2DDD2] rounded-2xl p-6 sm:p-7 shadow-xs hover:border-[#0B4F3F] transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF3F0] text-[#0B4F3F] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h2 className="font-display text-xl text-[#0B4F3F]">
                      {cert.title}
                    </h2>
                  </div>
                  <p className="text-sm text-[#54615B] leading-relaxed">
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#54615B]">
              अधिकृत अर्ज नमुना, शुल्क व कागदपत्र पडताळणीसाठी ग्रामपंचायत कार्यालयाशी ({VILLAGE_INFO.phone}) संपर्क साधावा.
            </p>
          </div>
        )}

        {activeTab === 'resolutions' && (
          <InfoPendingState
            title={`ग्रामसभा ठराव व सूचना — ${PENDING_MESSAGE}`}
            description="ग्रामसभेत मंजूर झालेले अधिकृत ठराव व महत्त्वाच्या सूचना ग्रामपंचायत कार्यालयाकडून प्राप्त झाल्यानंतर येथे प्रसिद्ध केल्या जातील."
            onNavigate={onNavigate}
          />
        )}
      </div>
    </div>
  );
}
