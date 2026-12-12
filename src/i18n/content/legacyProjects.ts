import type { Locale } from "../config";
import type { LegacyProjectFallback } from "@/lib/content-fallback";

type Fields = Pick<LegacyProjectFallback, "format" | "role" | "claim">;

/**
 * Traductions des projets « Pionniers » (contenu Sanity ou fallback),
 * repérés par leur titre. Un projet absent d'ici reste en français.
 */
const BY_TITLE: Record<string, Record<Exclude<Locale, "fr">, Fields>> = {
  "The Other Side": {
    en: { format: "Stereoscopic 360° VR short film", role: "Directed — partners Panocam 3D + Holodia (O. Zitvogel)", claim: "The first French immersive stereoscopic 360° short film." },
    es: { format: "Cortometraje VR 360° estereoscópico", role: "Dirección — socios Panocam 3D + Holodia (O. Zitvogel)", claim: "El primer cortometraje francés inmersivo estereoscópico en 360°." },
    ar: { format: "فيلم قصير بالواقع الافتراضي 360° مجسّم", role: "الإخراج — بالشراكة مع Panocam 3D وHolodia (O. Zitvogel)", claim: "أول فيلم قصير فرنسي غامر ومجسّم بزاوية 360°." },
  },
  "Shopper Lab Essilor": {
    en: { format: "360° tour", role: "360 operator, stitching, editing — produced by Gunsmoke", claim: "An immersive R&D piece for a major industrial group's shopper lab." },
    es: { format: "Visita 360°", role: "Operador 360, stitching, edición — Producción Gunsmoke", claim: "Inmersión de I+D para el shopper lab de un gran grupo industrial." },
    ar: { format: "جولة 360°", role: "تشغيل كاميرا 360، دمج الصور، المونتاج — إنتاج Gunsmoke", claim: "تجربة غامرة للبحث والتطوير لمختبر المتسوّقين لدى مجموعة صناعية كبرى." },
  },
  "INRA · CIRAD Corse": {
    en: { format: "360° drone + immersive guided tour", role: "Editing, stitching", claim: "A 360° drone view over Corsica, then a tour of the world's largest citrus collection." },
    es: { format: "Dron 360° + visita guiada inmersiva", role: "Edición, stitching", claim: "Vista de dron en 360° sobre Córcega y visita a la mayor colección de cítricos del mundo." },
    ar: { format: "تصوير جوي 360° وجولة إرشادية غامرة", role: "المونتاج ودمج الصور", claim: "مشهد جوي 360° لجزيرة كورسيكا، ثم جولة في أكبر مجموعة حمضيات في العالم." },
  },
  "Making of Noob 360°": {
    en: { format: "360° behind the scenes", role: "360° filming, stitching, editing", claim: "An immersive behind-the-scenes of Noob, the French pop-culture web series." },
    es: { format: "Detrás de cámaras 360°", role: "Grabación 360°, stitching, edición", claim: "Detrás de cámaras inmersivo de la webserie Noob, cultura pop francesa." },
    ar: { format: "كواليس 360°", role: "تصوير 360°، دمج الصور، المونتاج", claim: "كواليس غامرة لسلسلة الويب Noob، من الثقافة الشعبية الفرنسية." },
  },
  "ELLE Décor": {
    en: { format: "360° video", role: "360/VR technical provider — produced by Plissken, Armstrong agency", claim: "A 360° video inside a Parisian apartment for the magazine brand." },
    es: { format: "Vídeo 360°", role: "Proveedor técnico 360/VR — Producción Plissken, agencia Armstrong", claim: "Vídeo 360° en el corazón de un apartamento parisino para la revista." },
    ar: { format: "فيديو 360°", role: "مزوّد تقني 360/VR — إنتاج Plissken، وكالة Armstrong", claim: "فيديو 360° داخل شقة باريسية لصالح المجلة." },
  },
  MIZIK: {
    en: { format: "Hybrid VR karaoke", role: "Concept, direction and production by XR-ONE", claim: "The first VR karaoke contest at Laval Virtual 2021. An XR-ONE original project." },
    es: { format: "Karaoke VR híbrido", role: "Concepción, dirección y producción XR-ONE", claim: "El primer concurso de karaoke en VR en Laval Virtual 2021. Proyecto propio de XR-ONE." },
    ar: { format: "كاريوكي هجين بالواقع الافتراضي", role: "الفكرة والإخراج والإنتاج: XR-ONE", claim: "أول مسابقة كاريوكي بالواقع الافتراضي في Laval Virtual 2021. مشروع خاص بـ XR-ONE." },
  },
};

export function localizeLegacyProjects(projects: LegacyProjectFallback[], locale: Locale): LegacyProjectFallback[] {
  if (locale === "fr") return projects;
  return projects.map((p) => {
    const t = BY_TITLE[p.title]?.[locale];
    return t ? { ...p, ...t } : p;
  });
}
