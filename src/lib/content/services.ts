/**
 * Service directory data (issue #12).
 *
 * SAMPLE DATA — the One-Stop Centre names and regions below are placeholders for
 * the prototype and MUST be replaced with a verified directory before launch
 * (domain lead, issue #07/#16). To avoid misdirecting a survivor, entries carry
 * NO fabricated phone numbers; each routes through the free 7711 helpline, which
 * can connect the caller to the nearest verified centre.
 *
 * Classification: GREEN (public service info). No personal data.
 */

import type { Lang } from "@/lib/types";

export interface Region {
  id: string;
  en: string;
  am: string;
}

export interface Centre {
  id: string;
  regionId: string;
  en: string;
  am: string;
}

export const REGIONS: Region[] = [
  { id: "addis", en: "Addis Ababa", am: "አዲስ አበባ" },
  { id: "oromia", en: "Oromia", am: "ኦሮሚያ" },
  { id: "amhara", en: "Amhara", am: "አማራ" },
  { id: "tigray", en: "Tigray", am: "ትግራይ" },
  { id: "south", en: "Sidama / South", am: "ሲዳማ / ደቡብ" },
  { id: "diredawa", en: "Dire Dawa", am: "ድሬ ዳዋ" },
];

// [Sample] prefix is intentional — do not present as verified until replaced.
export const CENTRES: Centre[] = [
  { id: "c-addis-1", regionId: "addis", en: "[Sample] Addis Ababa One-Stop Centre", am: "[ናሙና] አዲስ አበባ One-Stop Centre" },
  { id: "c-addis-2", regionId: "addis", en: "[Sample] Addis Ababa Women & Children Support Centre", am: "[ናሙና] አዲስ አበባ የሴቶችና ሕፃናት ድጋፍ ማዕከል" },
  { id: "c-oromia-1", regionId: "oromia", en: "[Sample] Adama One-Stop Centre", am: "[ናሙና] አዳማ One-Stop Centre" },
  { id: "c-amhara-1", regionId: "amhara", en: "[Sample] Bahir Dar One-Stop Centre", am: "[ናሙና] ባህር ዳር One-Stop Centre" },
  { id: "c-tigray-1", regionId: "tigray", en: "[Sample] Mekelle One-Stop Centre", am: "[ናሙና] መቀሌ One-Stop Centre" },
  { id: "c-south-1", regionId: "south", en: "[Sample] Hawassa One-Stop Centre", am: "[ናሙና] ሃዋሳ One-Stop Centre" },
  { id: "c-diredawa-1", regionId: "diredawa", en: "[Sample] Dire Dawa One-Stop Centre", am: "[ናሙና] ድሬ ዳዋ One-Stop Centre" },
];

export function regionLabel(r: Region, lang: Lang): string {
  return lang === "am" ? r.am : r.en;
}

export function centreLabel(c: Centre, lang: Lang): string {
  return lang === "am" ? c.am : c.en;
}

export function centresInRegion(regionId: string): Centre[] {
  return CENTRES.filter((c) => c.regionId === regionId);
}
