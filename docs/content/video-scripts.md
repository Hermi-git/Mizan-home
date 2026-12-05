# Awareness video scripts & storyboards (Module 1 / issue #06)

The app ships these as **in-browser animated explainers** (see
`src/lib/content/awarenessContent.ts`) — tiny, offline, nothing downloaded to the
device. Use the scripts below if you also want to record real 2D clips
(Canva/CapCut); if you do, set `videoSrc` on the explainer and add
`.vtt` subtitle tracks for om/ti.

> All content is synthetic/public and grounded in cited law. Have the Domain lead
> verify every citation and the Amharic wording before the demo (issue #07/#16).

---

## Video 1 — "Recognizing hidden violence" ( የተደበቀ ጥቃትን ማወቅ)

| # | Visual | Amharic narration | English |
|---|--------|-------------------|---------|
| 1 | Alert icon | ጥቃት ሁልጊዜ አካላዊ አይደለም። ብዙ ጊዜ ተደብቆ ይቆያል። | Violence isn't always physical. Often it stays hidden. |
| 2 | Broken heart | ማዋረድ፣ ማስፈራራት እና ዘወትር መቆጣጠር — ይህ ስሜታዊ ጥቃት ነው። | Insults, threats, and constant control — emotional abuse. |
| 3 | Banknote | ገንዘብሽን መቆጣጠር ወይም ደሞዝሽን መውሰድ — ኢኮኖሚያዊ ጥቃት ነው። | Controlling your money or taking your income — economic abuse. |
| 4 | Phone | ስልክሽን መከታተል፣ ማስፈራሪያ መልዕክቶች፣ ያለፈቃድሽ ምስል ማጋራት — ዲጂታል ጥቃት ነው። | Tracking your phone, threats, sharing images without consent — online abuse. |
| 5 | People | ከቤተሰብሽና ከጓደኞችሽ እንድትለዪ ማድረግ — የጥቃት ምልክት ነው። | Being cut off from family and friends — a warning sign. |
| 6 | Heart | እነዚህን ካስተዋልሽ፣ ብቻሽን አይደለሽም። እገዛ አለ። | If you notice these, you are not alone. Help is here. |

Length target: ~35s. Tone: calm, non-blaming, second person.

---

## Video 2 — "Your rights & safe reporting" (መብትሽ እና ደህንነቱ የተጠበቀ ሪፖርት)

| # | Visual | Amharic narration | English |
|---|--------|-------------------|---------|
| 1 | Scales | ሕጉ ከጎንሽ ነው። | The law is on your side. |
| 2 | Scales | በኢፌዴሪ ሕገ መንግሥት አንቀጽ 34 እና 35 ሴቶች እኩል መብት እና ጥበቃ አላቸው። | FDRE Constitution Art. 34 & 35: equal rights and protection. |
| 3 | Home | የ2000 የተሻሻለው የቤተሰብ ሕግ በጋብቻ ውስጥ እኩልነትን ያረጋግጣል። ደሞዝሽ ያንቺ ነው። | 2000 Revised Family Code: equality in marriage. Your income is yours. |
| 4 | Shield | የ2004 የወንጀል ሕግ አስገድዶ መድፈርን እና የቤት ውስጥ ጥቃትን ወንጀል አድርጓል። | 2004 Criminal Code: rape and domestic violence are crimes. |
| 5 | Briefcase | በስራ ቦታ ወሲባዊ ትንኮሳ በአዋጅ ቁጥር 1156/2019 የተከለከለ ነው። | Workplace sexual harassment prohibited (Proc. 1156/2019). |
| 6 | Phone call | ደህንነቱ በተጠበቀ ሁኔታ እገዛ አግኚ፦ 7711 ደውዪ (ነጻ)፣ ወይም 991 (ፖሊስ)። | Get help safely: 7711 (free) or 991 (police). |
| 7 | Phone call | ማስረጃ አስቀምጪ፣ ወደ One-Stop Centre ሂጂ፣ EWLA፦ +251 11 550 8394። | Keep evidence, visit a One-Stop Centre, EWLA: +251 11 550 8394. |
| 8 | Heart | አንቺ ብቻሽን አይደለሽም። | You are not alone. |

Length target: ~50s.

**Sources:** FDRE Constitution Art. 34/35 · Revised Family Code 2000 · Criminal Code 2004 · Labour Proclamation 1156/2019 · National GBV Helpline 7711.

---

## Editing the content
All of the above lives in `src/lib/content/awarenessContent.ts`. To change wording,
add a language, or reorder scenes, edit that file — the player picks it up with no
code changes. Scene illustrations map to icons in `src/components/safe/Illustration.tsx`.
