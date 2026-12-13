"use client";

import { assetsFor, categoryName, visibleCategories, type CategoryKey } from "@/lib/catalog";
import { dictionary } from "@/lib/i18n";
import type { AccessLevel, Locale } from "@/lib/types";

type Props = {
  locale: Locale;
  access: AccessLevel;
  active: CategoryKey;
  onSelect: (key: CategoryKey) => void;
};

export default function CategoryLibrary({ locale, access, active, onSelect }: Props) {
  const t = dictionary(locale);

  return (
    <section className="category-library" aria-label={t.featureLibrary}>
      <div className="retro-panel-heading">{t.library}</div>
      <div className="category-strip">
        {visibleCategories(access).map((category) => {
          const first = assetsFor(category.key, access)[0];
          return (
            <button
              key={category.key}
              type="button"
              className={active === category.key ? "is-active" : ""}
              onClick={() => onSelect(category.key)}
            >
              {first ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={first.thumbnailSrc ?? first.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="empty-category-mark">×</span>
              )}
              <b>{categoryName(category.key, locale)}</b>
            </button>
          );
        })}
      </div>
    </section>
  );
}
