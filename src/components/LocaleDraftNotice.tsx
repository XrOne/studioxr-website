import { getDictionary, isPublished, type Locale } from "@/i18n";

/**
 * Bandeau discret sur une langue pas encore publiée (traduction en cours).
 * N'apparaît jamais en français ni sur une langue publiée.
 */
export default function LocaleDraftNotice({ locale }: { locale: Locale }) {
  const text = getDictionary(locale).language.draftNotice;
  if (isPublished(locale) || !text) return null;
  return (
    <div role="note" className="locale-draft-notice">
      {text}
    </div>
  );
}
