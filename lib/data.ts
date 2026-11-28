import { COMPANY, getWhatsAppUrl } from "@/lib/company";

export interface ProjectItem {
  slug: string;
  name: string;
  folderName: string;
  type: string;
  coverImage: string;
  images: string[];
  // Optional client-supplied fields — kept unpublished (undefined) until provided by client
  location?: string;
  overview?: string;
  videos?: string[];
  connectivity?: string[];
  nearbyFacilities?: string[];
  developmentDetails?: string[];
  plotLayoutAndSizes?: string[];
  approvalsAndLegal?: string[];
}

const encodeAssetPath = (folder: string, file: string) =>
  `/assests/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;

function buildGallery(folder: string, files: string[]): string[] {
  return files.map((file) => encodeAssetPath(folder, file));
}

export const projects: ProjectItem[] = [
  {
    slug: "krishna-virasat",
    name: "Krishna Virasat",
    folderName: "Krishna Virasat Images",
    type: "Plotted Residential Township",
    coverImage: encodeAssetPath(
      "Krishna Virasat Images",
      "WhatsApp Image 2026-09-01 at 1.15.40 PM (1).jpeg"
    ),
    images: buildGallery("Krishna Virasat Images", [
      "WhatsApp Image 2026-09-01 at 1.15.40 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.35 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.36 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.26 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.27 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.27 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.27 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.28 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.28 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.28 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.29 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.29 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.29 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.30 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.31 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.32 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.34 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.35 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.36 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.36 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.36 PM (3).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.37 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.37 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.38 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.38 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.38 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.39 PM.jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.39 PM (1).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.39 PM (2).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.39 PM (3).jpeg",
      "WhatsApp Image 2026-09-01 at 1.15.40 PM.jpeg",
    ]),
  },
  {
    slug: "ram-niwas-the-bagh",
    name: "Ram Niwas The Bagh",
    folderName: "Ram Niwas The Bagh Images",
    type: "Plotted Residential Township",
    coverImage: encodeAssetPath("Ram Niwas The Bagh Images", "1.jpeg"),
    images: buildGallery("Ram Niwas The Bagh Images", [
      "1.jpeg",
      "2.jpeg",
      "3.jpeg",
      "4.jpeg",
      "5.jpeg",
      "6.jpeg",
      "7.jpeg",
      "9.jpeg",
      "10.jpeg",
      "11.jpeg",
      "12.jpeg",
      "13.jpeg",
    ]),
  },
  {
    slug: "shree-krishna-van",
    name: "Shree Krishna Van",
    folderName: "Shree Krishna Van Images",
    type: "Plotted Residential Township",
    coverImage: encodeAssetPath("Shree Krishna Van Images", "1.jpeg"),
    images: buildGallery("Shree Krishna Van Images", [
      "1.jpeg",
      "2.jpeg",
      "3.jpeg",
      "4.jpeg",
      "5.jpeg",
      "6.jpeg",
      "7.jpeg",
      "8.jpeg",
      "9.jpeg",
      "10.jpeg",
      "11.jpeg",
      "12.jpeg",
      "13.jpeg",
    ]),
  },
  {
    slug: "the-hari-nikunj-block-j",
    name: "The Hari Nikunj Block J",
    folderName: "The Hari Nikunj Block J Images",
    type: "Plotted Residential Township",
    coverImage: encodeAssetPath("The Hari Nikunj Block J Images", "1.jpeg"),
    images: buildGallery("The Hari Nikunj Block J Images", [
      "1.jpeg",
      "2.jpeg",
      "3.jpeg",
      "4.jpeg",
      "5.jpeg",
      "6.jpeg",
      "7.jpeg",
      "8.jpeg",
      "9.jpeg",
      "10.jpeg",
      "11.jpeg",
      "12.jpeg",
      "13.jpeg",
      "14.jpeg",
      "15.jpeg",
      "16.jpeg",
      "17.jpeg",
      "18.jpeg",
      "19.jpeg",
    ]),
  },
  {
    slug: "virdavan-yash-vihar",
    name: "Virdavan Yash Vihar",
    folderName: "Virdavan Yash Vihar Images",
    type: "Plotted Residential Township",
    coverImage: encodeAssetPath("Virdavan Yash Vihar Images", "1.jpeg"),
    images: buildGallery("Virdavan Yash Vihar Images", [
      "1.jpeg",
      "2.jpeg",
      "4.jpeg",
      "5.jpeg",
      "6.jpeg",
      "7.jpeg",
      "8.jpeg",
      "9.jpeg",
      "10.jpeg",
      "11.jpeg",
      "12.jpeg",
      "13.jpeg",
      "14.jpeg",
      "15.jpeg",
      "16.jpeg",
      "17.jpeg",
      "18.jpeg",
      "19.jpeg",
      "21.jpeg",
      "22.jpeg",
      "23.jpeg",
    ]),
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export const heroSlides = [
  {
    id: 0,
    image: encodeAssetPath("Ram Niwas The Bagh Images", "1.jpeg"),
    badge: COMPANY.brandName,
    headline: "WHERE LAND\nBUILDS LEGACY",
    accent: "BUILDS LEGACY",
    sub: "Building Trust. Creating Legacies.",
    hindi: "विश्वास की नींव पर, भविष्य की विरासत का निर्माण।",
    desc: "Your Trusted Partner in Real Estate. DHAN DHARA GROUP में आपका स्वागत है। हम विश्वास, पारदर्शिता और व्यावसायिक प्रतिबद्धता के साथ Real Estate क्षेत्र में बेहतर प्रॉपर्टी अवसर उपलब्ध कराने के लिए समर्पित हैं।",
    cta1: { label: "Explore Our Projects", href: "/#projects" },
    cta2: { label: "Book A Site Visit", href: "/#contact" },
  },
  {
    id: 1,
    image: encodeAssetPath(
      "Krishna Virasat Images",
      "WhatsApp Image 2026-09-01 at 1.15.40 PM (1).jpeg"
    ),
    badge: "Building Trust. Creating Legacies.",
    headline: "WHERE LAND\nBUILDS LEGACY",
    accent: "BUILDS LEGACY",
    sub: "Building Trust. Creating Legacies.",
    hindi: "विश्वास की नींव पर, भविष्य की विरासत का निर्माण।",
    desc: "Your Trusted Partner in Real Estate. DHAN DHARA GROUP में आपका स्वागत है। हम विश्वास, पारदर्शिता और व्यावसायिक प्रतिबद्धता के साथ Real Estate क्षेत्र में बेहतर प्रॉपर्टी अवसर उपलब्ध कराने के लिए समर्पित हैं।",
    cta1: { label: "About Our Company", href: "/#about" },
    cta2: { label: "Contact Us", href: "/contact" },
  },
  {
    id: 2,
    image: encodeAssetPath("Virdavan Yash Vihar Images", "1.jpeg"),
    badge: "Jaipur & Alwar, Rajasthan",
    headline: "WHERE LAND\nBUILDS LEGACY",
    accent: "BUILDS LEGACY",
    sub: "Building Trust. Creating Legacies.",
    hindi: "विश्वास की नींव पर, भविष्य की विरासत का निर्माण।",
    desc: "Your Trusted Partner in Real Estate. DHAN DHARA GROUP में आपका स्वागत है। हम विश्वास, पारदर्शिता और व्यावसायिक प्रतिबद्धता के साथ Real Estate क्षेत्र में बेहतर प्रॉपर्टी अवसर उपलब्ध कराने के लिए समर्पित हैं।",
    cta1: { label: "Explore Our Projects", href: "/#projects" },
    cta2: {
      label: "WhatsApp Enquiry",
      href: getWhatsAppUrl(
        "Hello DHAN DHARA GROUP! I am interested in knowing more about your projects."
      ),
    },
  },
];
