export const COMPANY = {
  brandName: "DHAN DHARA GROUP",
  shortBrandTop: "Dhan Dhara",
  shortBrandBottom: "Group",
  legalName: "DHAN DHARA DEVELOPERS LLP",
  tagline: "WHERE LAND BUILDS LEGACY",
  supportingTagline: "Building Trust. Creating Legacies.",
  hindiMessage: "विश्वास की नींव पर, भविष्य की विरासत का निर्माण।",
  logo: {
    src: "/assests/DDG LOGO 2 PNG.png",
    iconSrc: "/assests/ddg-logo-icon.png",
    alt: "DHAN DHARA GROUP Official Logo",
    width: 2680,
    height: 2310,
    iconWidth: 1668,
    iconHeight: 1491,
  },
  contact: {
    phoneDisplay: "+91 92160 23190",
    phoneHref: "tel:+919216023190",
    whatsappNumber: "919216023190",
    whatsappUrl: "https://wa.me/919216023190",
    email: "dhandharadevelopers@gmail.com",
    emailHref: "mailto:dhandharadevelopers@gmail.com",
    instagram: "https://www.instagram.com/dhan.dhara.developers_/",
  },
  offices: [
    {
      id: "jaipur",
      title: "Jaipur — Head Office",
      badge: "Head Office",
      city: "Jaipur",
      shortAddress: "C-104, West Way Heights, Narayan Vihar, Mansarovar, Jaipur, Rajasthan – 302020",
      addressLines: [
        "C-104, West Way Heights,",
        "Narayan Vihar, Mansarovar,",
        "Jaipur, Rajasthan – 302020, India.",
      ],
      mapUrl:
        "https://www.google.com/maps/place/26%C2%B052%E2%80%9910.3%22N+75%C2%B042%E2%80%9956.2%22E/@26.869528,75.7130471,17z/data=!3m1!4b1!4m4!3m3!8m2!3d26.869528!4d75.715622",
    },
    {
      id: "alwar",
      title: "Alwar — Corporate Office",
      badge: "Corporate Office",
      city: "Alwar",
      shortAddress: "Near Telco Circle, Vigyan Nagar, Tijara Road, Alwar, Rajasthan – 301001",
      addressLines: [
        "Near Telco Circle,",
        "Vigyan Nagar, Tijara Road,",
        "Alwar, Rajasthan – 301001, India.",
      ],
      mapUrl: "https://share.google/HorNLAh75rh9IZ6BP",
    },
  ],
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) return COMPANY.contact.whatsappUrl;
  return `${COMPANY.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const HOME_COPY = {
  hero: {
    brand: "DHAN DHARA GROUP",
    headline: "WHERE LAND BUILDS LEGACY",
    supportingHeadline: "Building Trust. Creating Legacies.",
    hindi: "विश्वास की नींव पर, भविष्य की विरासत का निर्माण।",
    descriptionEnglish: "Your Trusted Partner in Real Estate.",
    descriptionHindi:
      "DHAN DHARA GROUP में आपका स्वागत है। हम विश्वास, पारदर्शिता और व्यावसायिक प्रतिबद्धता के साथ Real Estate क्षेत्र में बेहतर प्रॉपर्टी अवसर उपलब्ध कराने के लिए समर्पित हैं।",
  },
  about: {
    englishLead:
      "DHAN DHARA GROUP is an emerging real estate company headquartered in Jaipur, Rajasthan, with its corporate office in Alwar.",
    hindiParagraphs: [
      "धन धरा ग्रुप राजस्थान की एक उभरती हुई Real Estate Company है, जिसका Head Office जयपुर और Corporate Office अलवर में स्थित है।",
      "हमारा उद्देश्य ग्राहकों को बेहतर प्रॉपर्टी अवसर उपलब्ध कराना और विश्वास, पारदर्शिता एवं व्यावसायिक प्रतिबद्धता के साथ Real Estate क्षेत्र में अपनी एक अलग पहचान स्थापित करना है।",
      "जयपुर और अलवर में अपनी उपस्थिति के साथ हम लगातार नए प्रोजेक्ट्स और नए अवसरों के माध्यम से विस्तार कर रहे हैं।",
      "हमारा मानना है कि जमीन केवल एक संपत्ति नहीं, बल्कि परिवार के भविष्य और आने वाली पीढ़ियों की विरासत है।",
    ],
    philosophyEnglish:
      "We don’t just deal in land; we believe in building relationships and creating lasting value.",
    philosophyHindi:
      "हम सिर्फ जमीन के अवसर नहीं देते, हम विश्वास, संबंध और भविष्य की विरासत बनाने में आपका साथ देते हैं।",
  },
  companyAtAGlance: {
    companyMetrics: [
      { value: 7, suffix: "+", label: "Projects", note: "Company Portfolio" },
      { value: 200, suffix: "+", label: "Company Clients", note: "Trusted Clients" },
      // NOTE: Client-provided figure "6 Months Company Journey" is flagged for confirmation before publishing.
      { value: 6, suffix: " Months", label: "Company Journey", note: "Active Operations" },
    ],
    leadershipExperience: [
      { value: 7, suffix: " Years", label: "Real Estate Experience", note: "Founders & Advisory Track Record" },
      { value: 2000, suffix: "+", label: "Happy Clients Experience", note: "Individual Advisory Experience" },
    ],
  },
  vision: {
    english:
      "To become one of India’s most trusted and respected real estate brands by setting high standards of transparency, customer satisfaction and professional excellence.",
    hindiLines: [
      "भारत की सबसे विश्वसनीय और प्रतिष्ठित Real Estate कंपनियों में अपनी पहचान स्थापित करना, जहाँ प्रत्येक ग्राहक को विश्वास, पारदर्शिता और बेहतर अनुभव मिले।",
      "हमारा सपना केवल एक कंपनी का विस्तार करना नहीं, बल्कि Real Estate क्षेत्र में एक ऐसी पहचान बनाना है जो गुणवत्ता, विश्वसनीयता और दीर्घकालिक संबंधों के लिए जानी जाए।",
    ],
  },
  mission: {
    lead: "Our mission is to make property decisions more transparent, informed and trustworthy.",
    points: [
      "ग्राहकों को भरोसेमंद और गुणवत्तापूर्ण Real Estate अवसर प्रदान करना।",
      "प्रत्येक प्रोजेक्ट में पारदर्शिता और सही जानकारी सुनिश्चित करना।",
      "ग्राहकों को बेहतर Property Decisions लेने में सहयोग देना।",
      "Associates और Business Partners के लिए विकास के नए अवसर तैयार करना।",
      "Professional Excellence और Customer Satisfaction को प्राथमिकता देना।",
      "नए शहरों में विस्तार करके मजबूत Brand Identity बनाना।",
    ],
  },
  whyChooseUs: {
    heading:
      "At DHAN DHARA GROUP, trust is not just a promise; it is the foundation of everything we do.",
    points: [
      { title: "Trust & Transparency", hindi: "विश्वास और पारदर्शिता" },
      { title: "Customer First", hindi: "ग्राहक हमारी प्राथमिकता" },
      { title: "Professional Guidance", hindi: "व्यावसायिक मार्गदर्शन" },
      { title: "Quality Opportunities", hindi: "बेहतर अवसर" },
      { title: "Long-Term Relationships", hindi: "मजबूत संबंध" },
      { title: "Dedicated Support", hindi: "समर्पित सेवा" },
    ],
  },
  coreValues: [
    { title: "Trust", hindi: "विश्वास" },
    { title: "Transparency", hindi: "पारदर्शिता" },
    { title: "Integrity", hindi: "ईमानदारी" },
    { title: "Growth", hindi: "विकास" },
    { title: "Teamwork", hindi: "सामूहिक प्रयास" },
    { title: "Commitment", hindi: "प्रतिबद्धता" },
  ],
  commitment: {
    headline: "Your Trust Is Our Greatest Achievement.",
    hindiHeadline: "आपका विश्वास हमारी सबसे बड़ी उपलब्धि है।",
    hindiLines: [
      "हमारा संकल्प है कि प्रत्येक ग्राहक को सम्मान, सही जानकारी और जिम्मेदार मार्गदर्शन मिले।",
      "हम ऐसे संबंध बनाने में विश्वास रखते हैं जो केवल एक लेन-देन तक सीमित न हों, बल्कि लंबे समय तक विश्वास और सहयोग पर आधारित हों।",
    ],
    closing: "Building Trust Today, Creating Legacies for Tomorrow.",
  },
  contactPage: {
    heading: "Let’s Build Your Future Together.",
    hindiSubheading: "आइए, आपके सपनों की प्रॉपर्टी की तलाश में आपका साथ दें।",
  },
} as const;
