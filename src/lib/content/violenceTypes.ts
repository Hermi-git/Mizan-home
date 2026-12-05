/**
 * "Types of violence & your rights" library (Learn tab, issue #06/#13).
 *
 * Bilingual (am + en) GREEN content: how to recognize each form of GBV, what
 * Ethiopian law says, and safe next steps. Grounded in cited instruments; no
 * PII, nothing invented. om/ti fall back to am/en via `localized()`.
 *
 * Each entry names an illustration image under /public/images/. If the file is
 * absent, the UI renders a styled gradient + icon fallback (see TypeThumb).
 */

import type { Lang } from "@/lib/types";

type Bi = Partial<Record<Lang, string>> & { am: string; en: string };

export type TypeIcon = "physical" | "harmful" | "economic" | "emotional" | "online";

export interface ViolenceType {
  id: string;
  image: string; // /public/images/<file>
  icon: TypeIcon;
  gradient: string; // tailwind gradient classes for the fallback/overlay
  title: Bi;
  tagline: Bi;
  recognize: Bi;
  law: Bi;
  steps: Bi;
}

export const VIOLENCE_TYPES: ViolenceType[] = [
  {
    id: "physical",
    image: "/images/physical-violence.jpg",
    icon: "physical",
    gradient: "from-rose-500 to-red-600",
    title: { am: "አካላዊ ጥቃት", en: "Physical violence" },
    tagline: {
      am: "መምታት፣ መግፋት፣ ማቃጠል ወይም በሰውነትሽ ላይ የሚደርስ ማንኛውም ጉዳት።",
      en: "Hitting, pushing, burning, or any harm to your body.",
    },
    recognize: {
      am: "መምታት፣ መጥፊያ፣ መግፋት፣ መታፈን፣ በመሳሪያ ማስፈራራት፣ ወይም ህክምና እንዳታገኚ መከልከል። ምልክቶች ጠባሳ፣ ሰበር እና ተደጋጋሚ 'አደጋዎች' ሊሆኑ ይችላሉ።",
      en: "Slapping, beating, pushing, choking, threats with a weapon, or being denied medical care. Signs can include bruises, fractures, and repeated 'accidents'.",
    },
    law: {
      am: "የኢፌዴሪ ሕገ መንግሥት አንቀጽ 35 ሴቶችን ከጉዳት ይጠብቃል። የ2004 የወንጀል ሕግ የቤት ውስጥ ጥቃትን፣ ድብደባን እና አስገድዶ መድፈርን ወንጀል አድርጓል — ሪፖርት ማድረግ መብትሽ ነው።",
      en: "Article 35 of the FDRE Constitution protects women from harm. The 2004 Criminal Code makes domestic violence, assault, and rape crimes — reporting is your right.",
    },
    steps: {
      am: "አደጋ ላይ ከሆንሽ 991 (ፖሊስ) ደውዪ። ለህክምና እና ለማስረጃ ወደ One-Stop Centre ሂጂ። ለድጋፍ እና ምክር 7711 (ነጻ) ደውዪ።",
      en: "If you are in danger, call 991 (police). Go to a One-Stop Centre for care and evidence. Call 7711 (free) for support and advice.",
    },
  },
  {
    id: "harmful",
    image: "/images/harmful-practices.jpg",
    icon: "harmful",
    gradient: "from-amber-500 to-orange-600",
    title: { am: "ጎጂ ልማዳዊ ድርጊቶች እና ማህበራዊ ጥቃት", en: "Harmful practices & social stigma" },
    tagline: {
      am: "ያለ ዕድሜ ጋብቻ፣ ግርዛት (FGM) እና ማግለል።",
      en: "Child marriage, FGM, and exclusion.",
    },
    recognize: {
      am: "ያለ ዕድሜ ወይም በግዴታ ጋብቻ፣ የሴት ልጅ ግርዛት፣ እና በባህል ስም የሚደረግ ማግለል ወይም ውርደት።",
      en: "Early or forced marriage, female genital mutilation (FGM), and exclusion or shaming done in the name of custom.",
    },
    law: {
      am: "የ2004 የወንጀል ሕግ ግርዛትን (FGM) እና ያለ ዕድሜ ጋብቻን ወንጀል አድርጓል። የተሻሻለው የቤተሰብ ሕግ (2000) ለጋብቻ ዝቅተኛውን ዕድሜ 18 አድርጎ ነፃ ፈቃድን ይጠይቃል።",
      en: "The 2004 Criminal Code criminalises FGM and child marriage. The Revised Family Code (2000) sets the minimum marriage age at 18 and requires free consent.",
    },
    steps: {
      am: "አንቺ ወይም የምታውቂያት ሰው ለአደጋ ከተጋለጠች 7711 ደውዪ። ትምህርት ቤቶች፣ የጤና ኬላዎች እና One-Stop Centre ሚስጥራዊ እገዛ ይሰጣሉ።",
      en: "If you or someone you know is at risk, call 7711. Schools, health posts, and One-Stop Centres offer confidential help.",
    },
  },
  {
    id: "economic",
    image: "/images/economic-violence.jpg",
    icon: "economic",
    gradient: "from-emerald-500 to-teal-600",
    title: { am: "ኢኮኖሚያዊ ጥቃት", en: "Economic violence" },
    tagline: {
      am: "ገንዘብ መከልከል፣ ገቢሽን መውሰድ ወይም ከስራ መከልከል።",
      en: "Withholding money, taking your income, or blocking work.",
    },
    recognize: {
      am: "ደሞዝሽን መውሰድ፣ ገንዘብ ማግኘትን መቆጣጠር፣ እንዳትሰሪ መከልከል፣ ወይም መሠረታዊ ፍላጎቶችን መንፈግ።",
      en: "Taking your salary, controlling access to money, forbidding you from working, or denying basic needs.",
    },
    law: {
      am: "የተሻሻለው የቤተሰብ ሕግ (2000) በጋብቻ ውስጥ እኩል መብት ይሰጣል — ገቢሽ እና ንብረትሽ ያንቺ ናቸው። የሠራተኛ አዋጅ ቁጥር 1156/2019 በስራ ቦታ መድልዎን ይከለክላል።",
      en: "The Revised Family Code (2000) grants equal rights in marriage — your income and property are yours. Labour Proclamation No. 1156/2019 prohibits discrimination at work.",
    },
    steps: {
      am: "ለሕግ ምክር EWLA ላይ +251 11 550 8394 ደውዪ። ገንዘብሽን እና ሰነዶችሽን ደህንነቱ በተጠበቀ ቦታ አስቀምጪ። ለድጋፍ 7711 ደውዪ።",
      en: "Call EWLA at +251 11 550 8394 for legal advice. Keep your money and documents somewhere safe. Call 7711 for support.",
    },
  },
  {
    id: "emotional",
    image: "/images/emotional-violence.jpg",
    icon: "emotional",
    gradient: "from-violet-500 to-indigo-600",
    title: { am: "ስነ-ልቦናዊ ጥቃት", en: "Psychological & emotional abuse" },
    tagline: {
      am: "ዛቻ፣ ማግለል እና ውርደት።",
      en: "Threats, isolation, and humiliation.",
    },
    recognize: {
      am: "ዘወትር መሳደብ፣ ማዋረድ፣ ማስፈራራት፣ ከቤተሰብና ከጓደኞች ማግለል፣ ወይም ዘወትር መቆጣጠር እና መጠርጠር።",
      en: "Constant insults, belittling, threats, cutting you off from family and friends, or constant control and jealousy.",
    },
    law: {
      am: "የኢፌዴሪ ሕገ መንግሥት አንቀጽ 34/35 ክብርሽን እና እኩልነትሽን ይጠብቃል። ዛቻ እና ተደጋጋሚ ትንኮሳ በወንጀል ሕጉ ሊጠየቁ ይችላሉ።",
      en: "Articles 34/35 of the FDRE Constitution protect your dignity and equality. Threats and repeated harassment can be addressed under the Criminal Code.",
    },
    steps: {
      am: "ስሜታዊ ጥቃትም እውነተኛ ጉዳት ነው። ከሰለጠነ ሰው ጋር ለመነጋገር 7711 ደውዪ። አስተማማኝ ከሆነ ሰው ጋር ግንኙነትሽን ጠብቂ።",
      en: "Emotional abuse is real harm. Call 7711 to talk to a trained person. Keep contact with someone you trust and feel safe with.",
    },
  },
  {
    id: "online",
    image: "/images/online-violence.jpg",
    icon: "online",
    gradient: "from-sky-500 to-blue-600",
    title: { am: "የዲጂታል እና ኦንላይን ጥቃት", en: "Online & digital violence (TFGBV)" },
    tagline: {
      am: "የሳይበር ክትትል፣ ማስፈራራት እና ያለ ፈቃድ ፎቶ ማጋራት።",
      en: "Cyberstalking, blackmail, and non-consensual photos.",
    },
    recognize: {
      am: "ስልክሽን ወይም መለያዎችሽን መከታተል፣ የማስፈራሪያ መልዕክቶች፣ ያለ ፈቃድሽ ምስል ማጋራት ወይም ለማጋራት ማስፈራራት።",
      en: "Monitoring your phone or accounts, threatening messages, sharing your images without consent, or threatening to share them.",
    },
    law: {
      am: "የግል መረጃ ጥበቃ አዋጅ ቁጥር 1321/2024 የግል መረጃሽን ይጠብቃል። ማስፈራራት እና ያለ ፈቃድ ምስል ማሰራጨት በወንጀል ሕጉ እና በኮምፒውተር ወንጀል አዋጅ ሊጠየቁ ይችላሉ።",
      en: "Personal Data Protection Proclamation No. 1321/2024 protects your personal data. Blackmail and sharing images without consent can be addressed under the Criminal Code and the Computer Crime Proclamation.",
    },
    steps: {
      am: "ማስረጃ አስቀምጪ (ስክሪንሾት)። የይለፍ ቃሎችሽን ቀይሪ እና ባለ ሁለት ደረጃ ማረጋገጫ አብሪ። ለምክር እና ሪፖርት 7711 ደውዪ።",
      en: "Keep evidence (screenshots). Change your passwords and turn on two-step verification. Call 7711 for advice and to report.",
    },
  },
];

export function localizedBi(field: Bi, lang: Lang): string {
  return field[lang] ?? field.en ?? field.am;
}
