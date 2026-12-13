import { I18N } from "./catalog-data";
import type { Locale } from "./types";

export type Dictionary = (typeof I18N)["en"];

export const LOCALES: { id: Locale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "ru", label: "RU" },
  { id: "zh", label: "简" },
];

export function dictionary(locale: Locale): Dictionary {
  return I18N[locale] ?? I18N.en;
}
