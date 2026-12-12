import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import "./production.css";

const STAGES = [
  { key: "prepa", href: "/parcours/prepa-prod", poster: "/methode/03-images-cles-neo-noir_v001.jpg", loop: "03-images-cles-neo-noir_v001" },
  { key: "tournage", href: "/parcours/tournage", poster: "/methode/tournage-foret_v001.jpg", loop: "tournage-foret_v001" },
  { key: "post", href: "/parcours/post-prod", poster: "/methode/06-livraison-film-musical_v001.jpg", loop: "06-livraison-film-musical_v001" },
] as const;

type StageKey = (typeof STAGES)[number]["key"];
type Copy = { title: string; stages: Record<StageKey, { label: string; description: string }> };

const COPY: Record<Locale, Copy> = {
  fr: {
    title: "Où en est votre film ?",
    stages: {
      prepa: { label: "Prépa prod", description: "Découpage, dépouillement, storyboard, animatique, dossier de présentation." },
      tournage: { label: "Tournage", description: "Prévisualisation des plans, SFX, tests avant tournage, inserts, raccords lumière et météo, figuration de masse." },
      post: { label: "Post-prod", description: "Étalonnage, upscale, HDR, sauver un dialogue ou une prise, reshoots." },
    },
  },
  en: {
    title: "Where is your film at?",
    stages: {
      prepa: { label: "Pre-production", description: "Shot list, script breakdown, storyboard, animatic, pitch deck." },
      tournage: { label: "Shoot", description: "Shot previz, SFX, camera tests, inserts, lighting and weather continuity, crowd extras." },
      post: { label: "Post-production", description: "Color grading, upscale, HDR, saving a line of dialogue or a take, reshoots." },
    },
  },
  es: {
    title: "¿En qué punto está su película?",
    stages: {
      prepa: { label: "Preproducción", description: "Guion técnico, desglose, storyboard, animática, dossier de presentación." },
      tournage: { label: "Rodaje", description: "Previsualización de planos, SFX, pruebas antes del rodaje, insertos, raccord de luz y clima, figuración masiva." },
      post: { label: "Posproducción", description: "Etalonaje, upscale, HDR, salvar un diálogo o una toma, reshoots." },
    },
  },
  ar: {
    title: "أين وصل فيلمك؟",
    stages: {
      prepa: { label: "ما قبل الإنتاج", description: "التقطيع الفني، تفريغ السيناريو، الستوري بورد، الأنيماتيك، ملف العرض." },
      tournage: { label: "التصوير", description: "التصوّر المسبق للّقطات، المؤثرات الخاصة، اختبارات قبل التصوير، لقطات إدراجية، تطابق الإضاءة والطقس، مشاهد المجاميع." },
      post: { label: "ما بعد الإنتاج", description: "تصحيح الألوان، رفع الدقة، HDR، إنقاذ حوار أو لقطة، إعادة التصوير." },
    },
  },
};

export default function ProductionStages({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section className="production stage-index" id="capacities" aria-labelledby="stages-title">
      <div className="container-x">
        <h2 className="display" id="stages-title">{t.title}</h2>
        <div className="stage-grid">
          {STAGES.map(stage => (
            <Link href={localePath(locale, stage.href)} key={stage.href} className="stage-card">
              <video poster={stage.poster} muted loop autoPlay playsInline preload="none" aria-hidden="true" width="640" height="360">
                <source src={`/methode/${stage.loop}.webm`} type="video/webm" />
                <source src={`/methode/${stage.loop}.mp4`} type="video/mp4" />
              </video>
              <div><h3 className="display">{t.stages[stage.key].label}</h3><p>{t.stages[stage.key].description}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
