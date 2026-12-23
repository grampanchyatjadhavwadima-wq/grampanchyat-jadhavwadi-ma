export type PageId =
  | 'home'
  | 'about'
  | 'members'
  | 'gramsabha'
  | 'schemes'
  | 'development'
  | 'water'
  | 'sanitation'
  | 'education'
  | 'religious'
  | 'gallery'
  | 'notices'
  | 'services'
  | 'contact';

export interface NavRoute {
  id: PageId;
  label: string;
  shortLabel: string;
  group: 'मुख्य' | 'प्रशासन व विकास' | 'गाव व सुविधा' | 'नागरिक सेवा';
  description: string;
}

export const PENDING_MESSAGE = 'माहिती लवकरच उपलब्ध होईल';

export const VILLAGE_INFO = {
  name: 'ग्रामपंचायत जाधववाडी मा.',
  shortName: 'जाधववाडी मा.',
  village: 'जाधववाडी मा.',
  officeName: 'ग्रामपंचायत जाधववाडी',
  taluka: 'माढा',
  district: 'सोलापूर',
  state: 'महाराष्ट्र',
  welcomeMessage: 'आपले स्वागत आहे – ग्रामपंचायत जाधववाडी मा.',
  establishedYear: '१९८२',
  population: '८०७',
  populationNote: '२०११ च्या जनगणनेनुसार',
  totalWards: '३',
  phone: '7756955878',
  email: 'grampanchyatjadhavwadima@gmail.com',
  schoolCount: '१',
  anganwadiCount: '२',
} as const;

export const VILLAGE_IMAGES = {
  grampanchayatOffice: '/assets/aistudio/grampanchayat_office_upright.jpg',
  ganeshNagnathTemple: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.39.10_3a75ac12.jpeg',
  marutiTemple: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.46.50_26d89139.jpeg',
  school: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.09.11_f259e247.jpeg',
  anganwadi: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.09.35_c8e5ba6d.jpeg',
  anganwadiActivity1: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.54.44_6c476684.jpeg',
  anganwadiActivity2: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.55.05_18f07f6e.jpeg',
} as const;

export interface OfficialMember {
  id: string;
  role: string;
  name: string;
  note: string;
}

export const OFFICIAL_MEMBERS: OfficialMember[] = [
  {
    id: 'sarpanch',
    role: 'सरपंच',
    name: 'श्री. राहुल अंगद जाधव',
    note: 'ग्रामपंचायत जाधववाडी मा.',
  },
  {
    id: 'upsarpanch',
    role: 'उपसरपंच',
    name: 'श्री. वसंत उत्तम पवार',
    note: 'ग्रामपंचायत जाधववाडी मा.',
  },
  {
    id: 'gramsevak',
    role: 'ग्रामपंचायत अधिकारी / ग्रामसेवक',
    name: 'सौ. प्रिती नितीन सुरवसे',
    note: 'ग्रामपंचायत कार्यालय, जाधववाडी मा.',
  },
];

export interface ReligiousPlace {
  id: string;
  name: string;
  image: string;
  category: string;
  alt: string;
  note: string;
  isReal?: boolean;
}

export const RELIGIOUS_PLACES: ReligiousPlace[] = [
  {
    id: 'ganesh-nagnath',
    name: 'श्री गणेश व श्री नागनाथ मंदिर',
    image: VILLAGE_IMAGES.ganeshNagnathTemple,
    category: 'धार्मिक स्थळ',
    alt: 'ग्रामपंचायत जाधववाडी मा. येथील श्री गणेश व श्री नागनाथ मंदिर प्रत्यक्ष छायाचित्र',
    note: 'गावातील प्रमुख धार्मिक श्रद्धास्थान. मंदिराचा विस्तृत इतिहास व उत्सव वेळापत्रकाची माहिती लवकरच उपलब्ध होईल.',
    isReal: true,
  },
  {
    id: 'maruti',
    name: 'श्री मारुती मंदिर',
    image: VILLAGE_IMAGES.marutiTemple,
    category: 'धार्मिक स्थळ',
    alt: 'ग्रामपंचायत जाधववाडी मा. येथील श्री मारुती मंदिर प्रत्यक्ष छायाचित्र',
    note: 'गावातील प्रमुख धार्मिक श्रद्धास्थान. मंदिरासंबंधी अधिक माहिती लवकरच उपलब्ध होईल.',
    isReal: true,
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ग्रामपंचायत कार्यालय' | 'धार्मिक स्थळे' | 'शैक्षणिक सुविधा';
  image: string;
  caption: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-office',
    title: 'ग्रामपंचायत जाधववाडी मा. कार्यालय',
    category: 'ग्रामपंचायत कार्यालय',
    image: VILLAGE_IMAGES.grampanchayatOffice,
    caption: 'ग्रामपंचायत जाधववाडी मा., ता. माढा, जि. सोलापूर कार्यालयातील प्रत्यक्ष छायाचित्र (संविधान दिवस).',
    alt: 'ग्रामपंचायत जाधववाडी मा. कार्यालय प्रत्यक्ष छायाचित्र',
  },
  {
    id: 'g-ganesh-nagnath',
    title: 'श्री गणेश व श्री नागनाथ मंदिर',
    category: 'धार्मिक स्थळे',
    image: VILLAGE_IMAGES.ganeshNagnathTemple,
    caption: 'जाधववाडी मा. येथील श्री गणेश व श्री नागनाथ मंदिर — प्रत्यक्ष छायाचित्र.',
    alt: 'श्री गणेश व श्री नागनाथ मंदिर जाधववाडी मा. प्रत्यक्ष छायाचित्र',
  },
  {
    id: 'g-maruti',
    title: 'श्री मारुती मंदिर',
    category: 'धार्मिक स्थळे',
    image: VILLAGE_IMAGES.marutiTemple,
    caption: 'जाधववाडी मा. येथील श्री मारुती मंदिर — प्रत्यक्ष छायाचित्र.',
    alt: 'श्री मारुती मंदिर जाधववाडी मा. प्रत्यक्ष छायाचित्र',
  },
  {
    id: 'g-school',
    title: 'जि.प. प्राथमिक शाळा, जाधववाडी (मा.)',
    category: 'शैक्षणिक सुविधा',
    image: VILLAGE_IMAGES.school,
    caption: 'जिल्हा परिषद प्राथमिक शाळा, जाधववाडी (मा.), ता. माढा, जि. सोलापूर — प्रत्यक्ष छायाचित्र.',
    alt: 'जिल्हा परिषद प्राथमिक शाळा जाधववाडी मा. प्रत्यक्ष छायाचित्र',
  },
  {
    id: 'g-anganwadi',
    title: 'अंगणवाडी क्र. १',
    category: 'शैक्षणिक सुविधा',
    image: VILLAGE_IMAGES.anganwadi,
    caption: 'अंगणवाडी क्र. १ (एकात्मिक बालविकास सेवा योजना प्रकल्प माढा) — प्रत्यक्ष छायाचित्र.',
    alt: 'अंगणवाडी क्र. १ जाधववाडी मा. प्रत्यक्ष छायाचित्र',
  },
  {
    id: 'g-activity-1',
    title: 'शाळा व अंगणवाडी उपक्रम — शैक्षणिक साहित्य',
    category: 'शैक्षणिक सुविधा',
    image: VILLAGE_IMAGES.anganwadiActivity1,
    caption: 'अंगणवाडीतील शैक्षणिक तक्ते व खेळणी उपक्रमाचे प्रत्यक्ष छायाचित्र.',
    alt: 'शाळा व अंगणवाडी उपक्रम प्रत्यक्ष छायाचित्र',
  },
  {
    id: 'g-activity-2',
    title: 'शाळा व अंगणवाडी उपक्रम — मेळावा रांगोळी',
    category: 'शैक्षणिक सुविधा',
    image: VILLAGE_IMAGES.anganwadiActivity2,
    caption: 'बालविकास व शाळा पूर्व तयारी संदेश देणारी मेळावा रांगोळी — प्रत्यक्ष छायाचित्र.',
    alt: 'अंगणवाडी मेळावा रांगोळी प्रत्यक्ष छायाचित्र',
  },
];

export const NAV_ROUTES: NavRoute[] = [
  {
    id: 'home',
    label: 'मुख्यपृष्ठ',
    shortLabel: 'मुख्यपृष्ठ',
    group: 'मुख्य',
    description: 'ग्रामपंचायत जाधववाडी मा. चे अधिकृत मुख्यपृष्ठ',
  },
  {
    id: 'about',
    label: 'ग्रामपंचायत परिचय',
    shortLabel: 'परिचय',
    group: 'मुख्य',
    description: 'स्थापना, लोकसंख्या, प्रभाग व गावाची मूळ माहिती',
  },
  {
    id: 'members',
    label: 'सरपंच व पदाधिकारी',
    shortLabel: 'पदाधिकारी',
    group: 'प्रशासन व विकास',
    description: 'सरपंच, उपसरपंच व ग्रामपंचायत अधिकारी यांची माहिती',
  },
  {
    id: 'gramsabha',
    label: 'ग्रामसभा माहिती',
    shortLabel: 'ग्रामसभा',
    group: 'प्रशासन व विकास',
    description: 'ग्रामसभा सूचना, बैठका व ठरावांसाठी विभाग',
  },
  {
    id: 'schemes',
    label: 'शासकीय योजना',
    shortLabel: 'शासकीय योजना',
    group: 'प्रशासन व विकास',
    description: 'केंद्र व राज्य शासनाच्या विविध योजनांची माहिती',
  },
  {
    id: 'development',
    label: 'विकासकामे',
    shortLabel: 'विकासकामे',
    group: 'प्रशासन व विकास',
    description: 'गावातील मंजूर व पूर्ण झालेल्या विकासकामांची माहिती',
  },
  {
    id: 'water',
    label: 'पाणीपुरवठा',
    shortLabel: 'पाणीपुरवठा',
    group: 'गाव व सुविधा',
    description: 'गावातील पिण्याच्या पाण्याची व्यवस्था व माहिती',
  },
  {
    id: 'sanitation',
    label: 'स्वच्छता अभियान',
    shortLabel: 'स्वच्छता',
    group: 'गाव व सुविधा',
    description: 'गावातील स्वच्छता व कचरा व्यवस्थापन माहिती',
  },
  {
    id: 'education',
    label: 'शिक्षण व अंगणवाडी',
    shortLabel: 'शिक्षण',
    group: 'गाव व सुविधा',
    description: 'जिल्हा परिषद शाळा आणि अंगणवाडी केंद्रांची माहिती',
  },
  {
    id: 'religious',
    label: 'गावातील धार्मिक स्थळे',
    shortLabel: 'धार्मिक स्थळे',
    group: 'गाव व सुविधा',
    description: 'श्री गणेश व श्री नागनाथ मंदिर आणि श्री मारुती मंदिर',
  },
  {
    id: 'gallery',
    label: 'फोटो गॅलरी',
    shortLabel: 'गॅलरी',
    group: 'गाव व सुविधा',
    description: 'ग्रामपंचायत कार्यालय, मंदिरे, शाळा व अंगणवाडीची प्रत्यक्ष छायाचित्रे',
  },
  {
    id: 'notices',
    label: 'सूचना व बातम्या',
    shortLabel: 'सूचना',
    group: 'नागरिक सेवा',
    description: 'अधिकृत ग्रामपंचायत सूचना, परिपत्रके व बातम्या',
  },
  {
    id: 'services',
    label: 'नागरिकांसाठी ऑनलाइन सेवा',
    shortLabel: 'नागरिक सेवा',
    group: 'नागरिक सेवा',
    description: 'जन्म-मृत्यू नोंदणी, विविध शासकीय दाखले व ग्रामसभा ठराव',
  },
  {
    id: 'contact',
    label: 'संपर्क',
    shortLabel: 'संपर्क',
    group: 'नागरिक सेवा',
    description: 'पत्ता, मोबाईल क्रमांक व ई-मेल संपर्क माहिती',
  },
];

export const PRIMARY_NAV_IDS: PageId[] = [
  'home',
  'about',
  'members',
  'services',
  'gallery',
  'contact',
];

export const CERTIFICATE_CATEGORIES = [
  {
    title: 'जन्म नोंदणी व दाखला',
    detail: 'जन्म नोंदणी व दाखल्यासाठी लागणारी कागदपत्रे, अर्ज प्रक्रिया व कार्यालयीन वेळेबाबत अधिकृत तपशील लवकरच उपलब्ध होईल.',
  },
  {
    title: 'मृत्यू नोंदणी व दाखला',
    detail: 'मृत्यू नोंदणी व दाखल्यासाठी लागणारी कागदपत्रे, अर्ज प्रक्रिया व शुल्काबाबत अधिकृत तपशील लवकरच उपलब्ध होईल.',
  },
  {
    title: 'विवाह नोंदणी दाखला',
    detail: 'विवाह नोंदणी अर्जाची माहिती व आवश्यक कागदपत्रांची यादी लवकरच उपलब्ध होईल.',
  },
  {
    title: 'रहिवासी दाखला',
    detail: 'ग्रामपंचायत स्तरावरील रहिवासी दाखल्यासाठी लागणारा तपशील लवकरच उपलब्ध होईल.',
  },
  {
    title: 'नमुना ८ उतारा व इतर दाखले',
    detail: 'इतर शासकीय दाखले व उताऱ्यांविषयी अधिकृत माहिती लवकरच उपलब्ध होईल.',
  },
];
