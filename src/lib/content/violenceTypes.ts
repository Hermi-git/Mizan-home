/**
 * "Types of violence & your rights" library (Learn tab, issue #06/#13).
 *
 * Full 4-language support (am, en, om, ti) with detailed, multi-part descriptions.
 * Grounded in cited instruments; no PII, nothing invented. Each entry names an
 * illustration image under /public/images/. If the file is absent, the UI renders
 * a styled gradient + icon fallback (see TypeThumb).
 */

import type { Lang } from "@/lib/types";

type MultiLang = Partial<Record<Lang, string>> & { am: string; en: string };

export type TypeIcon = "physical" | "harmful" | "economic" | "emotional" | "online";

export interface ViolenceType {
  id: string;
  image: string; // /public/images/<file>
  icon: TypeIcon;
  gradient: string; // tailwind gradient classes for the fallback/overlay
  title: MultiLang;
  tagline: MultiLang;
  recognize: MultiLang;
  law: MultiLang;
  steps: MultiLang;
}

export const VIOLENCE_TYPES: ViolenceType[] = [
  {
    id: "emotional",
    image: "/images/emotional-violence.jpg",
    icon: "emotional",
    gradient: "from-violet-500 to-indigo-600",
    title: { 
      am: "ስነ-ልቦናዊ እና ስሜታዊ ጥቃት", 
      en: "Psychological & emotional abuse",
      om: "Dararaa sammuu fi miiraa",
      ti: "ናይ ኣእምሮን ስምዒትን ዓመጽ"
    },
    tagline: {
      am: "ዛቻ፣ ማግለል፣ ማዋረድ እና ቋሚ መቆጣጠር።",
      en: "Threats, isolation, humiliation, and constant control.",
      om: "Sodaachisuu, addaan baasuu, salphisuu fi yeroo hunda to'achuu.",
      ti: "ምፍርራሕ፣ ምንጽልቲ፣ ምንሕሓስን ወትሩ ምቁጽጻርን።"
    },
    recognize: {
      am: "ዘወትር መሳደብ፣ ማዋረድ፣ ማስፈራራት፣ ከቤተሰብና ከጓደኞች ማግለል፣ ወይም ዘወትር መቆጣጠር እና መጠርጠር። ምልክቶች፦ 'አንቺ በቂ አይደለሽም'፣ 'ማንም አይመኝሽም'፣ የስልክሽን ይለፍ ቃል መጠየቅ፣ የተለያየ ልብስ ስትለብሺ መቁጣት፣ ወይም በሚመርጫቸው ሰዎች ላይ መናገር። ይህ አእምሮሽን፣ በራስሽ መተማመንን እና የሰውነት ጤናሽን ይጎዳል።",
      en: "Constant insults, belittling, threats, cutting you off from family and friends, or constant control and jealousy. Signs include: 'You're not good enough,' 'No one will want you,' demanding your phone password, getting angry when you dress differently, or talking over people you care about. This harms your mental health, confidence, and even physical wellbeing.",
      om: "Yeroo hunda arrabsoo, salphisuu, sodaachisuu, maatii fi hiriyyoota irraa addaan si baasuu, ykn yeroo hunda si to'achuu fi hinaaffaa. Mallattoowwan: 'Ati gahaa miti,' 'Namni tokko iyyuu si hin barbaadu,' password bilbila keetii gaafachuu, yeroo uffata adda addaa uffattu aaruu, ykn namoota jaallattu irratti dubbachuu. Kun fayyaa sammuu keetii, ofitti amanamummaa kee fi illee fayyaa qaamaa kee miidhaa.",
      ti: "ወትሩ ምስድዳድ፣ ምንሕሓስ፣ ምፍርራሕ፣ ካብ ስድራቤትን ኣዕሩኽን ምንጽልቲ፣ ወይ ወትሩ ምቁጽጻርን ቅንኣትን። ምልክታት፦ 'ኣንቲ ኣይትኣኽልን፣' 'ሓደ ሰብ'ውን ኣይደልየክን፣' ፓስዎርድ ተሌፎንኪ ምሕታት፣ ምስ ፈላሊ ክዳን ምስ ተኸደንኪ ምቁጥዋር፣ ወይ ኣብ ሊዕሊ ሰባት እትፈትዎም ምዝራብ። እዚ ንጥዕና ኣእምሮኺ፣ ርእሰ-ተኣማንነትኪን ንኸም'ዚ'ውን ንኣካላዊ ጽቡቕ ሂወትኪን የጎድእ።"
    },
    law: {
      am: "የኢፌዴሪ ሕገ መንግሥት አንቀጽ 34/35 ክብርሽን እና እኩልነትሽን ይጠብቃል። ዛቻ እና ተደጋጋሚ ትንኮሳ በወንጀል ሕጉ ሊጠየቁ ይችላሉ። በስራ ቦታ ስነ-ልቦናዊ ትንኮሳ በአዋጅ ቁጥር 1156/2019 የተከለከለ ነው። በጋብቻ ውስጥ እኩል መብቶች አሉሽ — ማንም ሰው አንቺን መቆጣጠር የለበትም።",
      en: "Articles 34/35 of the FDRE Constitution protect your dignity and equality. Threats and repeated harassment can be addressed under the Criminal Code. Psychological harassment at work is prohibited under Proclamation No. 1156/2019. You have equal rights in marriage — no one has the right to control you.",
      om: "Kutaa 34/35 Heera Mootummaa FDRE kabajaa fi walqixxummaa kee ni eega. Sodaachisuu fi dararaa irra deddeebiin Seera Yakka jalatti ilaalamuu danda'a. Dararaan sammuu bakka hojii irratti Labsii Lak. 1156/2019 jalatti dhorkameera. Gaa'elaetti mirga walqixaa qabda — namni kamiyyuu mirga si to'achuu hin qabu.",
      ti: "ኣንቀጽ 34/35 ሕገ መንግስቲ ፌዴራላዊ ደሞክራሲያዊ ሪፓብሊክ ኢትዮጵያ ክብርኻን ማዕርነትካን የጋላ። ምፍርራሕን ተደጋጋሚ ምትንኻፍን ብሕጊ ዕምጽጽጽ ክርአ ይኽእል። ናይ ኣእምሮ ምትንኳፍ ኣብ ስራሕ ብወጊዕ ቁጽሪ 1156/2019 ተኺኑ'ዩ። ኣብ ሓዳር ማዕረ መሰላት ኣለካ — ዝኾነ ሰብ መሰል ንኽቆጻጸረካ የብሉን።"
    },
    steps: {
      am: "ስሜታዊ ጥቃትም እውነተኛ ጉዳት ነው። ከሰለጠነ ሰው ጋር ለመነጋገር 7711 ደውዪ። አስተማማኝ ከሆነ ሰው ጋር ግንኙነትሽን ጠብቂ። በራስሽ ያለሽን ስሜት በማስታወሻ መጻፍ ሊረዳ ይችላል። የደህንነት እቅድ ቢያስፈልግ፣ ሰነዶችሽን እና ገንዘብሽን ደህንነቱ በተጠበቀ ቦታ አስቀምጪ። ብቻሽን አይደለሽም።",
      en: "Emotional abuse is real harm. Call 7711 to talk to a trained person. Keep contact with someone you trust and feel safe with. Writing down how you feel can help. If you need a safety plan, keep your documents and money somewhere safe. You are not alone.",
      om: "Dararaan miiraa miidhaa dhugaadha. Nama leenji'e waliin haasa'uuf 7711 bilbilaa. Nama amantu fi nageenya itti qabdu waliin qunnamtii turuuf. Akkamitti akka sitti dhaga'amu barreessuun gargaaruu danda'a. Yoo karoora nageenya barbaadde, waraqaalee keetii fi qarshii kee bakka nageenya keessa kaa'i. Kophaa kee miti.",
      ti: "ናይ ስምዒት ዓመጽ ሓቀኛ ጉድኣት'ዩ። 7711 ደውል ምስ ዝሰልጠነ ሰብ ንኽትዛረብ። ምስ ሰብ እትኣምኖን እትድሕንሉን ርክብ ሕሉው። ከመይ ከም ዝስምዓካ ምጽሓፍ ክሕግዝ ይኽእል። እንተ ደሊኻ ውዓል ድሕነት፣ ሰነዳትካን ገንዘብካን ኣብ ውሑስ ቦታ ሐዝ። በይንኻ ኣይኮንካን።"
    },
  },
  {
    id: "harmful",
    image: "/images/harmful-practices.jpg",
    icon: "harmful",
    gradient: "from-amber-500 to-orange-600",
    title: { 
      am: "ጎጂ ልማዳዊ ድርጊቶች እና ማህበራዊ ጥቃት", 
      en: "Harmful practices & social stigma",
      om: "Amala miidhaa fi salphina hawaasaa",
      ti: "ኣጽዋር ባህልን ማሕበራዊ ምንቍቓሕን"
    },
    tagline: {
      am: "ያለ ዕድሜ ጋብቻ፣ ግርዛት (FGM)፣ እና በባህል ስም ማግለል።",
      en: "Child marriage, FGM, and exclusion in the name of custom.",
      om: "Gaa'ela dargaggummaa, FGM, fi aadaa jedhanii addaan baasuu.",
      ti: "ቀልጢፍ ሓዳር፣ FGM፣ ከምኡ'ውን ብስም ባህሊ ምንሕሓስ።"
    },
    recognize: {
      am: "ያለ ዕድሜ ወይም በግዴታ ጋብቻ፣ የሴት ልጅ ግርዛት (FGM)፣ ከትምህርት ቤት ወይም ማህበረሰብ ማግለል፣ እና በባህል ወይም በኃይማኖት ስም የሚደረግ ማዋረድ። ምልክቶች፦ ከትምህርት ቤት መውጣት፣ ድንገተኛ 'ጉዞ'፣ ወይም 'ልጅ ዝግጅት እናደርግላታለን' መባል።",
      en: "Early or forced marriage, female genital mutilation (FGM), exclusion from school or community, and shaming done in the name of culture or religion. Signs include: dropping out of school, sudden 'trips,' or being told 'we're preparing her for marriage.'",
      om: "Gaa'ela dargaggummaa ykn dirqamaan, FGM, mana barumsaa ykn hawaasa irraa addaan baasuu, fi aadaa ykn amantii jedhanii salphisuu. Mallattoowan: mana barumsaa dhiisuu, tasaa 'imala,' ykn 'ishee gaa'elaaf qopheessina' jedhamuun.",
      ti: "ቀልጢፍ ወይ ብግዲ ዝኸውን ሓዳር፣ FGM፣ ካብ ቤት ትምህርቲ ወይ ማሕበረሰብ ምንጽልቲ፣ ከምኡ'ውን ብስም ባህሊ ወይ ሃይማኖት ዝግበር ምንሕሓስ። ምልክታት፦ ካብ ቤት ትምህርቲ ምውጻእ፣ ብሃንደበት 'መገሻ፣' ወይ 'ንሳ ንሓዳር ንዳሉዋ ኣለና' ምባል።"
    },
    law: {
      am: "የ2004 የወንጀል ሕግ ግርዛትን (FGM) እና ያለ ዕድሜ ጋብቻን ወንጀል አድርጓል። የተሻሻለው የቤተሰብ ሕግ (2000) ለጋብቻ ዝቅተኛውን ዕድሜ 18 አድርጎ ነፃ ፈቃድን ይጠይቃል። ሁሉም ሴት ልጆች የመማር እና በማህበረሰብ መሳተፍ መብት አላቸው።",
      en: "The 2004 Criminal Code criminalises FGM and child marriage. The Revised Family Code (2000) sets the minimum marriage age at 18 and requires free consent. All girls have the right to education and participation in society.",
      om: "Seera Yakka 2004 FGM fi gaa'ela dargaggummaa yakka godha. Seera Maatii Haaromfame (2000) umurii gaa'elaa gad aanu 18 kaa'e fi tole bilisaa barbaada. Intallan hundinuu mirga barnoota fi hirmaannaa hawaasaa qabu.",
      ti: "ሕጊ ዕምጽጽጽ 2004 FGM ከምኡ'ውን ቀልጢፍ ሓዳር ወንጀል ይገብሮ። እተሐደሰ ሕጊ ቤተሰብ (2000) ዝተሓተ ዕድመ ሓዳር 18 ምዃኑ ይኸውን ከምኡ'ውን ናጻ ፍቓድ የድሊ። ዅሎም ኣዋልድ መሰል ትምህርትን ምስታፍ ኣብ ማሕበረሰብን ኣለወን።"
    },
    steps: {
      am: "አንቺ ወይም የምታውቂያት ሰው ለአደጋ ከተጋለጠች 7711 ደውዪ። ትምህርት ቤቶች፣ የጤና ኬላዎች እና One-Stop Centre ሚስጥራዊ እገዛ ይሰጣሉ። ክልላዊ የሴቶች ጉዳይ ቢሮዎች እና EWLA ሕጋዊ ድጋፍ ይሰጣሉ። በአደጋ ውስጥ ከሆንሽ ወደ ማንኛውም የጤና ኬላ ወይም One-Stop Centre መሄድ ትችያለሽ።",
      en: "If you or someone you know is at risk, call 7711. Schools, health posts, and One-Stop Centres offer confidential help. Regional Women's Affairs Bureaus and EWLA provide legal support. If you're in danger, you can go to any health post or One-Stop Centre.",
      om: "Yoo ati ykn namni beektu balaa keessa jiraate 7711 bilbilaa. Manni barnomsaa, buufata fayyaa fi Wiirtuu Hojii Tokkoo gargaarsa dhuunfaa ni kennu. Waajjiroonni Dhimmaa Dubartoota Naannoo fi EWLA deeggarsa seera ni kennu. Yoo balaa keessa jiraatte gara buufata fayyaa ykn Wiirtuu Hojii Tokkoo kamiyyuu deemuun ni danda'ama.",
      ti: "ኣንቲ ወይ ሰብ እትፈልጥዮ ኣብ ሓደጋ እንተ ደኣ ጸኒሑ 7711 ደውል። ቤት ትምህርቲ፣ ጣብያታት ጥዕናን ማእከላት One-Stopን ምስጢራዊ ሓገዝ ይህቡ። ቢሮታት ጉዳያት ደቂ-ኣንስትዮ ሞንጎን EWLAን ሕጋዊ ደገፍ ይህቡ። ኣብ ሓደጋ እንተ ኣለኻ ናብ ዝኾነ ጣብያ ጥዕና ወይ ማእከል One-Stop ክትከይድ ትኽእል።"
    },
  },
  {
    id: "economic",
    image: "/images/economic-violence.jpg",
    icon: "economic",
    gradient: "from-emerald-500 to-teal-600",
    title: { 
      am: "ኢኮኖሚያዊ ጥቃት", 
      en: "Economic violence",
      om: "Dararaa dinagdee",
      ti: "ቁጠባዊ ዓመጽ"
    },
    tagline: {
      am: "ገንዘብ መከልከል፣ ገቢሽን መውሰድ ወይም ከስራ መከልከል።",
      en: "Withholding money, taking your income, or blocking work.",
      om: "Qarshii dhowwuu, galii kee fudha chuu ykn hojii dhowwuu.",
      ti: "ገንዘብ ምክልኻል፣ እቶትካ ምውሳድ ወይ ካብ ስራሕ ምክልኻል።"
    },
    recognize: {
      am: "ደሞዝሽን መውሰድ፣ የባንክ መለያ መክፈት ወይም ገንዘብ ማግኘትን መከልከል፣ እንዳትሰሪ መከልከል፣ ወይም መሠረታዊ ፍላጎቶችን (ምግብ፣ ልብስ፣ መድኃኒት) መንፈግ። ምልክቶች፦ 'ገንዘቡ የኔ ነው'፣ 'አንቺ ምንም አትያውቂም'፣ ወይም በገንዘብ ላይ ጥያቄ በሚቀርብ ጊዜ ተኮሰ።",
      en: "Taking your salary, forbidding you from opening a bank account or accessing money, preventing you from working, or denying basic needs (food, clothes, medicine). Signs include: 'The money is mine,' 'You don't know anything,' or anger whenever money is mentioned.",
      om: "Mindaa kee fudha chuu, akka akkaawuntii baankii bante ykn qarshii argachuu si dhowwuu, akka hin hojjenne si dhowwuu, ykn barbaachisummaa bu'uuraa (nyaata, uffata, qoricha) si dhowwuu. Mallattoowwan: 'Qarshiin kun kan koo ti,' 'Ati homaa hin beektu,' ykn yeroo hunda waa'ee qarshii dhufu aaruu.",
      ti: "ደሞዝካ ምውሳድ፣ ሕሳብ ባንኪ ንኽትኸፍት ወይ ገንዘብ ንኽትረኽብ ምክልኻል፣ ካብ ምስራሕ ምክልኻል፣ ወይ መሰረታዊ ድሌታት (መግቢ፣ ክዳውንቲ፣ መድሃኒት) ምኽልኻል። ምልክታት፦ 'እቲ ገንዘብ ናተይ'ዩ፣' 'ኣንቲ ዋላሓንቲ ኣይትፈልጥን፣' ወይ ኣብ ዝኾነ ግዜ ብዛዕባ ገንዘብ ምስ ተዛረበ ምቁጥዋር።"
    },
    law: {
      am: "የተሻሻለው የቤተሰብ ሕግ (2000) በጋብቻ ውስጥ እኩል መብት ይሰጣል — ገቢሽ እና ንብረትሽ ያንቺ ናቸው። የሠራተኛ አዋጅ ቁጥር 1156/2019 በስራ ቦታ መድልዎን ይከለክላል። በሕግ፣ ሁለቱም ባለትዳሮች የቤተሰብ ንብረት ላይ እኩል መብት አላቸው።",
      en: "The Revised Family Code (2000) grants equal rights in marriage — your income and property are yours. Labour Proclamation No. 1156/2019 prohibits discrimination at work. By law, both spouses have equal rights to family property.",
      om: "Seera Maatii Haaromfame (2000) gaa'elaetti mirga walqixaa ni kenna — galiin keetii fi qabeenya kee kan kee ti. Labsii Hojjetaa Lak. 1156/2019 loogii bakka hojii irratti ni dhorkaa. Seeraan, lamaan isaanii iyyuu mirga walqixaa qabeenya maatii irratti qabu.",
      ti: "እተሐደሰ ሕጊ ቤተሰብ (2000) ኣብ ሓዳር ማዕረ መሰላት ይህብ — እቶትካን ንብረትካን ናትካ'ዩ። ዋጋዕ ሰራሕተኛ ቁጽሪ 1156/2019 ምድልሉል ኣብ ቦታ ስራሕ ይኸልክል። ብሕጊ፣ ኽልቲኦም መጻምድቲ ማዕረ መሰላት ኣብ ንብረት ቤተሰብ ኣለዎም።"
    },
    steps: {
      am: "ለሕግ ምክር EWLA ላይ +251 11 550 8394 ደውዪ። ገንዘብሽን እና ሰነዶችሽን (መታወቂያ፣ የትዳር የምስክር ወረቀት) ደህንነቱ በተጠበቀ ቦታ አስቀምጪ። የራስሽን የባንክ መለያ ለመክፈት መብት አለሽ። ለድጋፍ 7711 ደውዪ።",
      en: "Call EWLA at +251 11 550 8394 for legal advice. Keep your money and documents (ID, marriage certificate) somewhere safe. You have the right to open your own bank account. Call 7711 for support.",
      om: "Gorsa seeraatiif EWLA irratti +251 11 550 8394 bilbilaa. Qarshii keetii fi waraqaalee kee (eenyummaa, ragaa gaa'elaa) bakka nageenya keessa kaa'i. Mirga akkaawuntii baankii mataa keetii banuuf ni qabda. Deeggarsa 7711 bilbilaa.",
      ti: "ሕጋዊ ምኽሪ ንምርካብ ንEWLA ኣብ +251 11 550 8394 ደውል። ገንዘብካን ሰነዳትካን (መንነት፣ ምስክር ወረቐት ሓዳር) ኣብ ውሕስ ቦታ ሐዝ። መሰል ናይ ገዛእ ርእስኻ ሕሳብ ባንኪ ንኽትከፍት ኣለካ። ደገፍ ንምርካብ 7711 ደውል።"
    },
  },
  {
    id: "online",
    image: "/images/online-violence.jpg",
    icon: "online",
    gradient: "from-sky-500 to-blue-600",
    title: { 
      am: "የዲጂታል እና ኦንላይን ጥቃት (TFGBV)", 
      en: "Online & digital violence (TFGBV)",
      om: "Dararaa dijitaalaa fi onlaayinii",
      ti: "ዲጂታላዊን ኦንላይንን ዓመጽ"
    },
    tagline: {
      am: "የሳይበር ክትትል፣ የፎቶ ማስፈራሪያ እና ያለ ፈቃድ ምስል ማጋራት።",
      en: "Cyberstalking, blackmail, and non-consensual photo sharing.",
      om: "Hordoffii saaybaraa, sodaachisuu suuraa fi suuraa tole malee qooduu.",
      ti: "ናይ ሳይበር ምክትታል፣ ምስልን ብዘይ ፍቓድ ምስሊ ምክፍፋልን።"
    },
    recognize: {
      am: "ስልክሽን ወይም የማህበራዊ ሚዲያ መለያዎችሽን መከታተል፣ የማስፈራሪያ መልዕክቶች፣ ያለ ፈቃድሽ ግላዊ ምስሎችን ወይም መረጃን ማጋራት ወይም ለማጋራት ማስፈራራት፣ ወይም በመስመር ላይ ማዋረድ። ምልክቶች፦ የይለፍ ቃሎችሽን መጠየቅ፣ 'ስልክሽን አሳየኝ'፣ መለያዎችሽን መቆጣጠር፣ ወይም በሚስጥር ፎቶ ወስጄአለሁ መባል።",
      en: "Monitoring your phone or social media accounts, threatening messages, sharing or threatening to share your private photos or information without consent, or online humiliation. Signs include: demanding your passwords, 'Show me your phone,' controlling your accounts, or being told 'I have photos of you.'",
      om: "Bilbila kee ykn akkaawuntii miidiyaa hawaasaa kee hordofuu, ergaaleewwan sodaachisuu, suuraa ykn odeeffannoo dhuunfaa keetii tole kee malee qooduu ykn qooduuf sodaachisuu, ykn onlaayinii salphisuu. Mallattoowwan: password kee gaafachuu, 'Bilbila kee na mul'isaa,' akkaawuntii kee to'achuu, ykn 'Suuraa kee qaba' jedhamuun.",
      ti: "ተሌፎንካ ወይ ሕሳባት ማሕበራዊ መራኸቢታትካ ምክትታል፣ መልእኽታት ምፍርራሕ፣ ብዘይ ፍቓድካ ውልቃዊ ስእልታትካ ወይ ሓበሬታ ምክፍፋል ወይ ንኽትካፈል ምፍርራሕ፣ ወይ ብመስመር ምንሕሓስ። ምልክታት፦ ፓስዎርዳትካ ምሕታት፣ 'ተሌፎንካ ኣርእየኒ፣' ሕሳባትካ ምቁጽጻር፣ ወይ 'ስእልታትካ ኣለኒ' ምባል።"
    },
    law: {
      am: "የግል መረጃ ጥበቃ አዋጅ ቁጥር 1321/2024 የግል መረጃሽን ይጠብቃል። ማስፈራራት እና ያለ ፈቃድ ምስል ማሰራጨት በወንጀል ሕግ እና በኮምፒውተር ወንጀል አዋጅ ሊጠየቁ ይችላሉ። ማንም ሰው ያለ ፍቃድሽ ምስልሽን ወይም የግል መረጃሽን ማጋራት መብት የለውም።",
      en: "Personal Data Protection Proclamation No. 1321/2024 protects your personal data. Blackmail and sharing images without consent can be addressed under the Criminal Code and the Computer Crime Proclamation. No one has the right to share your photos or personal information without your consent.",
      om: "Labsii Eegumsa Deetaa Dhuunfaa Lak. 1321/2024 deetaa dhuunfaa kee ni eega. Sodaachisuu fi suuraa tole malee qooduun Seera Yakka fi Labsii Yakka Kompiitaraa jalatti ilaalamuu danda'a. Namni kamiyyuu tole kee malee suuraa kee ykn odeeffannoo dhuunfaa kee qooduuf mirga hin qabu.",
      ti: "ዋጋዕ ዕቀባ ውልቃዊ ሓበሬታ ቁጽሪ 1321/2024 ውልቃዊ ሓበሬታኻ የጋላ። ምፍርራሕን ብዘይ ፍቓድ ምስሊ ምክፍፋልን ብሕጊ ዕምጽጽጽን ዋጋዕ ወንጀል ኮምፒውተርን ክርአ ይኽእል። ዝኾነ ሰብ መሰል ንኽካፈል ስእልታትካ ወይ ውልቃዊ ሓበሬታኻ ብዘይ ፍቓድካ የብሉን።"
    },
    steps: {
      am: "ማስረጃ አስቀምጪ (ስክሪንሾት ወስጂ እና በደህንነት አስቀምጪ)። የይለፍ ቃሎችሽን ቀይሪ እና ባለ ሁለት ደረጃ ማረጋገጫ አብሪ። ለምክር እና ሪፖርት 7711 ደውዪ። ያለ ፈቃድ ምስል ከተሰራጨ 991 (ፖሊስ) ወይም የሳይበር ወንጀል ክፍል ሪፖርት አድርጊ። ብቻሽን አይደለሽም።",
      en: "Keep evidence (take screenshots and save them safely). Change your passwords and turn on two-step verification. Call 7711 for advice and to report. If images are shared without consent, report to 991 (police) or the cyber crime unit. You are not alone.",
      om: "Ragaa qabaadhaa (sikireenishooti fudhaadhaa fi nageenya keessa kuusaa). Password kee jijjiri fi mirkaneessa sadarkaa lamaa banaa. Gorsa fi gabaasaaf 7711 bilbilaa. Yoo suuraan tole malee qoodame, 991 (poolisii) ykn kutaa yakka saaybaraa gabaasaa. Kophaa kee miti.",
      ti: "መርኣያ ሕሉው (ስክሪንሾት ውሰድን ብውሕስነት ሐዝን)። ፓስዎርዳትካ ቀይርን ክልተ-ደረጃ ምርግጋጽ ኣብርርን። ምኽሪን ንምሕባርን 7711 ደውል። ስእልታት ብዘይ ፍቓድ እንተ ተዘርጊሐን፣ ን991 (ፖሊስ) ወይ ክፍሊ ወንጀል ሳይበር ሕብር። በይንኻ ኣይኮንካን።"
    },
  },
];

export function localizedBi(field: MultiLang, lang: Lang): string {
  return field[lang] ?? field.am ?? field.en;
}
