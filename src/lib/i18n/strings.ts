/**
 * i18n string dictionary (issue #13).
 *
 * `en` is the source of truth and defines every key. Other languages are
 * Partial — missing keys fall back via the chain in `t()`:
 *   requested → am → en
 * so an untranslated Afaan Oromoo / Tigrinya string shows Amharic (closer for
 * most users) and finally English.
 *
 * SAFETY NOTE: Amharic and English are complete and reviewed-pending. Afaan
 * Oromoo (om) and Tigrinya (ti) are provided ONLY for UI chrome we are confident
 * about; safety-critical copy (quiz results, crisis, legal) intentionally falls
 * back to Amharic rather than risk an incorrect translation in a GBV context.
 * A native speaker MUST complete + verify om/ti before production (issue #13).
 */

import type { Lang } from "@/lib/types";

const en = {
  // common
  "common.back": "Back",
  "common.share": "Share",
  "common.startOver": "Start over",
  "common.quickExit": "Quick Exit",
  // budget camouflage cover
  "budget.title": "Mizan Budget",
  "budget.heading": "Monthly household budget (ETB)",
  "budget.income": "Monthly income",
  "budget.rent": "Rent / housing",
  "budget.food": "Food & groceries",
  "budget.other": "Other expenses",
  "budget.totalSpent": "Total spent",
  "budget.remaining": "Remaining",
  "budget.savingsRate": "Savings rate",
  "budget.openSecure": "Open secure area (demo)",
  // pin gate
  "pin.title": "Enter PIN",
  "pin.subtitle": "Enter your 4-digit code to continue.",
  "pin.unlock": "Unlock",
  // safe-space nav
  "nav.home": "Home",
  "nav.learn": "Learn",
  "nav.quiz": "Am I Safe?",
  "nav.chat": "Ask",
  "nav.help": "Get help",
  // hub
  "hub.title": "Mizan Safe Space",
  "hub.subtitle": "Private. Nothing you do here is saved. Use Quick Exit any time.",
  "hub.learn.title": "Learn",
  "hub.learn.desc": "Short videos on your rights and safe reporting.",
  "hub.quiz.title": "Am I Safe?",
  "hub.quiz.desc": "A quick private check — answers never leave your phone.",
  "hub.chat.title": "Ask a question",
  "hub.chat.desc": "Get grounded answers, or talk to a real person.",
  "hub.help.title": "Get help now",
  "hub.help.desc": "Helplines, One-Stop Centres, and USSD for any phone.",
  // learn
  "learn.title": "Learn",
  "learn.subtitle": "Short animated guides. Nothing is downloaded or saved to your phone.",
  // quiz
  "quiz.title": "Am I Safe?",
  "quiz.subtitle": "Tap an answer. This stays on your phone and is wiped when you leave.",
  "quiz.yes": "Yes",
  "quiz.no": "No",
  "quiz.seeResult": "See my result",
  "quiz.result.title": "Your private result",
  "quiz.result.high": "Your answers suggest you may be in serious danger.",
  "quiz.result.escalating": "Some answers point to escalating risk. It may help to make a safety plan.",
  "quiz.result.low": "Your answers don't show immediate risk signs. Support is still here if you need it.",
  "quiz.seeHelp": "See help options now",
  "quiz.explore": "Explore support",
  "quiz.isolation": "Does someone stop you from seeing family or friends?",
  "quiz.money_control": "Does someone control all the money or take your income?",
  "quiz.phone_surveillance": "Does someone check your phone or track where you go?",
  "quiz.threats": "Has someone threatened to hurt you or your children?",
  "quiz.physical_fear": "Are you ever afraid for your physical safety at home?",
  // chat
  "chat.title": "Ask a question",
  "chat.disclaimer": "Automated assistant — answers from verified Ethiopian law & services. Not legal advice.",
  "chat.placeholder": "Type your question…",
  "chat.talkToPerson": "Talk to a person — call 7711",
  "chat.seeHelp": "See all help options",
  "chat.error": "Something went wrong. You can call 7711 (free) to talk to a trained person any time.",
  "chat.sources": "Sources",
  // referral
  "referral.title": "Get help",
  "referral.ussdTitle": "No smartphone? Dial on any phone",
  "referral.ussdSubtitle": "Works on basic feature phones without internet.",
  "referral.note.helpline": "Free, confidential, 24/7",
  "referral.note.police": "Immediate emergencies",
  "referral.note.ewla": "Free legal aid",
  "referral.consent": "You choose what to share. Nothing is sent to any service without your consent.",
  "referral.centresTitle": "One-Stop Centres",
  "referral.regionLabel": "Choose your region",
  "referral.regionPlaceholder": "Select a region…",
  "referral.centreConnect": "Call 7711 to be connected",
  "referral.centresSample": "Sample list for this prototype — centres to be verified before launch.",
  "referral.centresNone": "Call 7711 (free) and they will connect you to the nearest centre.",
  // USSD simulator
  "ussd.dial": "Dial *771*2# and press call…",
  "ussd.header": "Mizan Support",
  "ussd.menu.talk": "1. Talk to someone",
  "ussd.menu.centre": "2. Nearest One-Stop Centre",
  "ussd.menu.rights": "3. Know your rights",
  "ussd.menu.exit": "0. Exit",
  "ussd.talk": "Call 7711 (free) to talk to a trained person, any time.",
  "ussd.centre": "Call 7711 (free). They will connect you to the nearest One-Stop Centre.",
  "ussd.rights": "You have equal rights in marriage (Family Code). Violence is a crime (Criminal Code). Help is free and confidential.",
  "ussd.back": "0. Back",
  "ussd.reset": "reset",
  // crisis card
  "crisis.title": "You deserve to be safe",
  "crisis.body": "If you are in danger right now, please reach out. These lines are free and confidential.",
  "crisis.whatHappens": "A trained person will listen and help you decide what to do next. You stay in control.",
  "crisis.callHelpline": "Call 7711 — free helpline",
  "crisis.callPolice": "Call police — 991",
  "crisis.callEwla": "Call EWLA legal aid",
  // hub reassurance banner
  "hub.banner": "RAM-only session • Zero history saved",
  // chat starter chips + grounded badge
  "chat.startersTitle": "Try one of these",
  "chat.starter.money": "My partner controls all my money — what are my rights?",
  "chat.starter.online": "How do I report online threats safely?",
  "chat.starter.divorce": "What are my rights in a divorce?",
  "chat.starter.report": "How do I report abuse to the police?",
  "chat.grounded": "Verified sources",
  // quiz progress
  "quiz.answeredLabel": "answered",
} as const;

export type MsgKey = keyof typeof en;

const am: Partial<Record<MsgKey, string>> = {
  "common.back": "ተመለስ",
  "common.share": "አጋራ",
  "common.startOver": "እንደገና ጀምሪ",
  "common.quickExit": "ፈጥኖ መውጫ",
  "budget.title": "ሚዛን በጀት",
  "budget.heading": "ወርሃዊ የቤተሰብ በጀት (ብር)",
  "budget.income": "ወርሃዊ ገቢ",
  "budget.rent": "ኪራይ / መኖሪያ",
  "budget.food": "ምግብ እና ግሮሰሪ",
  "budget.other": "ሌሎች ወጪዎች",
  "budget.totalSpent": "ጠቅላላ ወጪ",
  "budget.remaining": "ቀሪ",
  "budget.savingsRate": "የቁጠባ መጠን",
  "budget.openSecure": "ደህንነቱ የተጠበቀ ክፍል ክፈቺ (ሙከራ)",
  "pin.title": "ፒን አስገቢ",
  "pin.subtitle": "ለመቀጠል የ4 አሃዝ ኮድሽን አስገቢ።",
  "pin.unlock": "ክፈቺ",
  "nav.home": "መነሻ",
  "nav.learn": "ተማሪ",
  "nav.quiz": "ደህንነቴ የተጠበቀ ነው?",
  "nav.chat": "ጠይቂ",
  "nav.help": "እገዛ አግኚ",
  "hub.title": "ሚዛን ደህንነቱ የተጠበቀ ቦታ",
  "hub.subtitle": "የግል ነው። እዚህ የምታደርጊው ነገር አይቀመጥም። በማንኛውም ጊዜ ፈጥኖ መውጫን ተጠቀሚ።",
  "hub.learn.title": "ተማሪ",
  "hub.learn.desc": "ስለ መብትሽ እና ደህንነቱ የተጠበቀ ሪፖርት አጫጭር ቪዲዮዎች።",
  "hub.quiz.title": "ደህንነቴ የተጠበቀ ነው?",
  "hub.quiz.desc": "ፈጣን የግል ምርመራ — መልሶች ከስልክሽ አይወጡም።",
  "hub.chat.title": "ጥያቄ ጠይቂ",
  "hub.chat.desc": "የተረጋገጡ መልሶችን አግኚ፣ ወይም ከሰው ጋር ተነጋገሪ።",
  "hub.help.title": "አሁን እገዛ አግኚ",
  "hub.help.desc": "የእገዛ መስመሮች፣ One-Stop Centre እና ለማንኛውም ስልክ USSD።",
  "learn.title": "ተማሪ",
  "learn.subtitle": "አጫጭር እነማ መመሪያዎች። ምንም ነገር አይወርድም ወይም በስልክሽ አይቀመጥም።",
  "quiz.title": "ደህንነቴ የተጠበቀ ነው?",
  "quiz.subtitle": "መልስ ንኪ። ይህ በስልክሽ ይቆያል እና ስትወጪ ይጠፋል።",
  "quiz.yes": "አዎ",
  "quiz.no": "አይ",
  "quiz.seeResult": "ውጤቴን አሳይ",
  "quiz.result.title": "የግል ውጤትሽ",
  "quiz.result.high": "መልሶችሽ በከባድ አደጋ ላይ ሊሆኚ እንደምትችዪ ያመለክታሉ።",
  "quiz.result.escalating": "አንዳንድ መልሶች እየጨመረ ያለ አደጋን ያመለክታሉ። የደህንነት እቅድ ማዘጋጀት ሊረዳ ይችላል።",
  "quiz.result.low": "መልሶችሽ አፋጣኝ የአደጋ ምልክቶችን አያሳዩም። ቢሆንም ድጋፍ እዚህ አለ።",
  "quiz.seeHelp": "አሁን የእገዛ አማራጮችን ይመልከቱ",
  "quiz.explore": "ድጋፍ ያስሱ",
  "quiz.isolation": "አንድ ሰው ቤተሰብሽን ወይም ጓደኞችሽን እንዳታዪ ይከለክልሻል?",
  "quiz.money_control": "አንድ ሰው ገንዘቡን ሁሉ ይቆጣጠራል ወይም ገቢሽን ይወስዳል?",
  "quiz.phone_surveillance": "አንድ ሰው ስልክሽን ይፈትሻል ወይም የምትሄጂበትን ይከታተላል?",
  "quiz.threats": "አንድ ሰው አንቺን ወይም ልጆችሽን ለመጉዳት አስፈራርቶሻል?",
  "quiz.physical_fear": "በቤት ውስጥ ለአካላዊ ደህንነትሽ ፈርተሽ ታውቂያለሽ?",
  "chat.title": "ጥያቄ ጠይቂ",
  "chat.disclaimer": "ራስ-ሰር ረዳት — ከተረጋገጠ የኢትዮጵያ ሕግ እና አገልግሎቶች የሚመለስ። የሕግ ምክር አይደለም።",
  "chat.placeholder": "ጥያቄሽን ጻፊ…",
  "chat.talkToPerson": "ከሰው ጋር ተነጋገሪ — 7711 ደውዪ",
  "chat.seeHelp": "ሁሉንም የእገዛ አማራጮች ይመልከቱ",
  "chat.error": "የሆነ ስህተት ተፈጥሯል። በማንኛውም ጊዜ 7711 (ነጻ) ደውለሽ ከሰለጠነ ሰው ጋር መነጋገር ትችያለሽ።",
  "chat.sources": "ምንጮች",
  "referral.title": "እገዛ አግኚ",
  "referral.ussdTitle": "ስማርትፎን የለሽም? በማንኛውም ስልክ ደውዪ",
  "referral.ussdSubtitle": "ያለ ኢንተርኔት በመደበኛ ስልኮች ይሰራል።",
  "referral.note.helpline": "ነጻ፣ ሚስጥራዊ፣ 24/7",
  "referral.note.police": "አፋጣኝ ድንገተኛ አደጋዎች",
  "referral.note.ewla": "ነጻ የሕግ እገዛ",
  "referral.consent": "ምን እንደምታጋሪ አንቺ ትወስኛለሽ። ያለ ፈቃድሽ ለማንም አገልግሎት ምንም አይላክም።",
  "referral.centresTitle": "One-Stop Centre ማዕከላት",
  "referral.regionLabel": "ክልልሽን ምረጪ",
  "referral.regionPlaceholder": "ክልል ምረጪ…",
  "referral.centreConnect": "ለመገናኘት 7711 ደውዪ",
  "referral.centresSample": "ለዚህ ናሙና የተዘጋጀ ዝርዝር — ማዕከላቱ ከመጀመሩ በፊት መረጋገጥ አለባቸው።",
  "referral.centresNone": "7711 (ነጻ) ደውዪ፤ ወደ ቅርብ ማዕከል ያገናኙሻል።",
  "ussd.dial": "*771*2# ደውዪና ጥሪ ተጫኚ…",
  "ussd.header": "ሚዛን ድጋፍ",
  "ussd.menu.talk": "1. ከሰው ጋር ተነጋገሪ",
  "ussd.menu.centre": "2. ቅርብ One-Stop Centre",
  "ussd.menu.rights": "3. መብትሽን እወቂ",
  "ussd.menu.exit": "0. ውጣ",
  "ussd.talk": "በማንኛውም ጊዜ ከሰለጠነ ሰው ጋር ለመነጋገር 7711 (ነጻ) ደውዪ።",
  "ussd.centre": "7711 (ነጻ) ደውዪ። ወደ ቅርብ One-Stop Centre ያገናኙሻል።",
  "ussd.rights": "በጋብቻ ውስጥ እኩል መብት አለሽ (የቤተሰብ ሕግ)። ጥቃት ወንጀል ነው (የወንጀል ሕግ)። እገዛ ነጻ እና ሚስጥራዊ ነው።",
  "ussd.back": "0. ተመለስ",
  "ussd.reset": "እንደገና",
  "crisis.title": "ደህንነትሽ ይገባሻል",
  "crisis.body": "አሁን አደጋ ላይ ከሆንሽ፣ እባክሽ እገዛ ጠይቂ። እነዚህ መስመሮች ነጻ እና ሚስጥራዊ ናቸው።",
  "crisis.whatHappens": "የሰለጠነ ሰው ያዳምጥሻል እና ቀጥሎ ምን ማድረግ እንዳለብሽ እንድትወስኚ ይረዳሻል። ውሳኔው ያንቺ ነው።",
  "crisis.callHelpline": "7711 ደውዪ — ነጻ የእገዛ መስመር",
  "crisis.callPolice": "ፖሊስ ደውዪ — 991",
  "crisis.callEwla": "EWLA የሕግ እገዛ ደውዪ",
  "hub.banner": "በ RAM ብቻ የሚሰራ • ምንም ታሪክ አይቀመጥም",
  "chat.startersTitle": "ከእነዚህ አንዱን ሞክሪ",
  "chat.starter.money": "የትዳር አጋሬ ገንዘቤን ሁሉ ይቆጣጠራል — መብቴ ምንድን ነው?",
  "chat.starter.online": "የመስመር ላይ ዛቻዎችን ደህንነቴ በተጠበቀ መንገድ እንዴት ሪፖርት አደርጋለሁ?",
  "chat.starter.divorce": "በፍቺ ጊዜ መብቴ ምንድን ነው?",
  "chat.starter.report": "ጥቃትን ለፖሊስ እንዴት ሪፖርት አደርጋለሁ?",
  "chat.grounded": "የተረጋገጡ ምንጮች",
  "quiz.answeredLabel": "ተመልሷል",
};

// Afaan Oromoo — UI chrome only (confident subset); rest falls back to Amharic.
const om: Partial<Record<MsgKey, string>> = {
  "common.back": "Duubatti",
  "common.quickExit": "Saffisaan Ba'i",
  "nav.home": "Mana",
  "nav.learn": "Baradhu",
  "nav.quiz": "Nagaa Jirtaa?",
  "nav.chat": "Gaafadhu",
  "nav.help": "Gargaarsa",
  "quiz.yes": "Eeyyee",
  "quiz.no": "Lakki",
  "budget.title": "Baajata Mizan",
};

// Tigrinya — UI chrome only (confident subset); rest falls back to Amharic.
const ti: Partial<Record<MsgKey, string>> = {
  "common.back": "ተመለስ",
  "common.quickExit": "ቀልጢፍካ ውጻእ",
  "nav.home": "መበገሲ",
  "nav.learn": "ተማሃር",
  "nav.quiz": "ድሕንቲ ድየ?",
  "nav.chat": "ሕተት",
  "nav.help": "ሓገዝ ርኸብ",
  "quiz.yes": "እወ",
  "quiz.no": "ኣይፋል",
  "budget.title": "ባጀት ሚዛን",
};

const DICT: Record<Lang, Partial<Record<MsgKey, string>>> = { en, am, om, ti };

/** Translate a key for a language with the fallback chain: lang → am → en. */
export function translate(lang: Lang, key: MsgKey): string {
  return DICT[lang]?.[key] ?? am[key] ?? en[key] ?? key;
}

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "am", label: "አማርኛ" },
  { code: "om", label: "Afaan Oromoo" },
  { code: "ti", label: "ትግርኛ" },
  { code: "en", label: "English" },
];
