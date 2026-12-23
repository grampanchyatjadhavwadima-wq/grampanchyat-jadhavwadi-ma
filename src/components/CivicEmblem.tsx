interface CivicEmblemProps {
  className?: string;
}

export function CivicEmblem({ className = 'w-11 h-11' }: CivicEmblemProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ग्रामपंचायत जाधववाडी मा. अधिकृत चिन्ह"
      role="img"
    >
      <circle cx="40" cy="40" r="37" fill="#FFFFFF" stroke="#0B4F3F" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="32" fill="#FAF8F3" stroke="#C8922D" strokeWidth="1.5" strokeDasharray="3 2" />
      {/* Rising sun behind rural horizon */}
      <path d="M22 47C22 37.059 30.059 29 40 29C49.941 29 58 37.059 58 47" fill="#FFF3E8" stroke="#D95B16" strokeWidth="1.5" />
      <path d="M40 21V25" stroke="#D95B16" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M27.5 26L30 29" stroke="#D95B16" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M52.5 26L50 29" stroke="#D95B16" strokeWidth="1.6" strokeLinecap="round" />
      {/* Stylized rural roofline / Gram Panchayat home */}
      <path d="M26 47L40 35L54 47" stroke="#0B4F3F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M31 46V56H49V46" fill="#FFFFFF" stroke="#0B4F3F" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M37.5 56V49.5H42.5V56" fill="#EAF3F0" stroke="#0B4F3F" strokeWidth="1.5" />
      {/* Agricultural green base */}
      <path d="M18 57C25 53 55 53 62 57" stroke="#0E6651" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 61C30 57.5 50 57.5 58 61" stroke="#0B4F3F" strokeWidth="1.5" strokeLinecap="round" />
      {/* Left & right grain stalks */}
      <path d="M16 48C14.5 41 15.5 34 19 28" stroke="#0E6651" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15.8 41L12.5 39M16 36L13 33.5M17.2 31.5L15 29" stroke="#0E6651" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M64 48C65.5 41 64.5 34 61 28" stroke="#0E6651" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M64.2 41L67.5 39M64 36L67 33.5M62.8 31.5L65 29" stroke="#0E6651" strokeWidth="1.4" strokeLinecap="round" />
      {/* Top saffron dot */}
      <circle cx="40" cy="14" r="2.2" fill="#D95B16" />
    </svg>
  );
}
