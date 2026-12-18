import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import "./workflow.css";

/**
 * Offre « conception de workflow » pour les sociétés de production, chaînes TV
 * et plateformes : on conçoit la chaîne IA, on l'installe dans leur pipeline,
 * leurs équipes la font tourner. Composant serveur, sans état.
 * Pas de numérotation (règle de Charly) : quatre volets, chacun avec ce qu'on
 * fait et ce qui est remis. Visuel réel : la planche de suivi de Nuit blanche.
 */
type Volet = { title: string; work: string; deliverable: string };

type Copy = {
  eyebrow: string; title1: string; title2: string; sub: string; cta: string;
  alt: string; caption: string; receive: string; volets: Volet[];
};

const COPY: Record<Locale, Copy> = {
  fr: {
    eyebrow: "Sociétés de production · Chaînes TV · Plateformes",
    title1: "Votre workflow IA.", title2: "Conçu avec vos équipes.",
    sub: "On conçoit la chaîne, on l'installe dans votre pipeline, vos équipes la font tourner.",
    cta: "Parler de votre workflow",
    alt: "Planche de suivi des images clés de Nuit blanche : chaque plan porte son statut (nouvelle, retouche, gardée) et sa version",
    caption: "Nuit blanche : statut et version de chaque image clé, plan par plan",
    receive: "Vous recevez",
    volets: [
      { title: "Audit", work: "Vos outils, vos formats de livraison, vos contraintes de droits et de sécurité.", deliverable: "une feuille de route chiffrée, poste par poste." },
      { title: "Mise en place", work: "La chaîne IA branchée sur votre pipeline : montage, VFX, étalonnage.", deliverable: "des workflows documentés, calés sur le style de vos productions." },
      { title: "Formation", work: "Vos équipes formées par poste, sur vos propres projets.", deliverable: "des opérateurs autonomes et un guide par poste." },
      { title: "Industrialisation", work: "Génération en batch, contrôle qualité, versions et traçabilité de chaque plan.", deliverable: "un process répétable, au cahier des charges du diffuseur." },
    ],
  },
  en: {
    eyebrow: "Production companies · TV channels · Streaming platforms",
    title1: "Your AI workflow.", title2: "Designed with your teams.",
    sub: "We design the pipeline, install it in yours, and your teams run it.",
    cta: "Talk about your workflow",
    alt: "Nuit blanche key frame tracking board: each shot shows its status (new, retouch, kept) and its version",
    caption: "Nuit blanche: status and version of every key frame, shot by shot",
    receive: "You receive",
    volets: [
      { title: "Audit", work: "Your tools, your delivery formats, your rights and security constraints.", deliverable: "a costed roadmap, department by department." },
      { title: "Setup", work: "The AI pipeline plugged into yours: editing, VFX, color grading.", deliverable: "documented workflows, tuned to the style of your productions." },
      { title: "Training", work: "Your teams trained by department, on your own projects.", deliverable: "autonomous operators and a guide for each department." },
      { title: "Scaling", work: "Batch generation, quality control, versioning and traceability of every shot.", deliverable: "a repeatable process that meets the broadcaster's specs." },
    ],
  },
  es: {
    eyebrow: "Productoras · Cadenas de TV · Plataformas",
    title1: "Su workflow de IA.", title2: "Diseñado con sus equipos.",
    sub: "Diseñamos la cadena, la instalamos en su pipeline y sus equipos la ponen en marcha.",
    cta: "Hablar de su workflow",
    alt: "Plancha de seguimiento de las imágenes clave de Nuit blanche: cada plano lleva su estado (nueva, retoque, conservada) y su versión",
    caption: "Nuit blanche: estado y versión de cada imagen clave, plano a plano",
    receive: "Usted recibe",
    volets: [
      { title: "Auditoría", work: "Sus herramientas, sus formatos de entrega, sus restricciones de derechos y de seguridad.", deliverable: "una hoja de ruta presupuestada, puesto por puesto." },
      { title: "Implementación", work: "La cadena de IA conectada a su pipeline: montaje, VFX, etalonaje.", deliverable: "workflows documentados, ajustados al estilo de sus producciones." },
      { title: "Formación", work: "Sus equipos formados por puesto, sobre sus propios proyectos.", deliverable: "operadores autónomos y una guía por puesto." },
      { title: "Industrialización", work: "Generación por lotes, control de calidad, versiones y trazabilidad de cada plano.", deliverable: "un proceso repetible, conforme al pliego de condiciones del difusor." },
    ],
  },
  ar: {
    eyebrow: "شركات الإنتاج · القنوات التلفزيونية · المنصّات",
    title1: "مسار عملكم بالذكاء الاصطناعي.", title2: "مصمَّم مع فرقكم.",
    sub: "نصمّم السلسلة، ونركّبها في خطّ إنتاجكم، وتتولّى فرقكم تشغيلها.",
    cta: "لنتحدّث عن مسار عملكم",
    alt: "لوحة متابعة الصور المفتاحية لفيلم Nuit blanche: لكل لقطة حالتها (جديدة، معدّلة، محفوظة) ورقم نسختها",
    caption: "Nuit blanche: حالة كل صورة مفتاحية ونسختها، لقطةً لقطة",
    receive: "تستلمون",
    volets: [
      { title: "التدقيق", work: "أدواتكم، وصيغ التسليم لديكم، وقيود الحقوق والأمان.", deliverable: "خارطة طريق مع تقدير التكاليف، قسمًا قسمًا." },
      { title: "التركيب", work: "سلسلة الذكاء الاصطناعي موصولة بخطّ إنتاجكم: المونتاج، المؤثرات البصرية، تصحيح الألوان.", deliverable: "مسارات عمل موثّقة، مضبوطة على أسلوب إنتاجاتكم." },
      { title: "التدريب", work: "تدريب فرقكم قسمًا قسمًا، على مشاريعكم الخاصة.", deliverable: "مشغّلون مستقلّون ودليل لكل قسم." },
      { title: "التوسّع", work: "توليد على دفعات، مراقبة الجودة، إدارة النسخ وتتبّع كل لقطة.", deliverable: "عملية قابلة للتكرار، وفق دفتر شروط جهة البث." },
    ],
  },
};

export default function Workflow({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section id="workflow" className="workflow-section" aria-labelledby="workflow-title">
      <div className="container-x">
        <div className="section-eyebrow">
          <span className="mono">{t.eyebrow}</span>
        </div>
        <h2 id="workflow-title" className="display section-title">
          {t.title1}
          <br />
          {t.title2}
        </h2>
        <div className="workflow-intro">
          <p className="workflow-sub">
            {t.sub}
          </p>
          <Link href={`${localePath(locale, "/brief")}?sujet=workflow`} className="cta-btn cta-btn-lg">
            {t.cta}
          </Link>
        </div>
        <figure className="workflow-figure">
          <picture>
            <source media="(max-width: 639px)" srcSet="/workflow/nb-planche-suivi-mobile_v001.jpg" width={900} height={630} />
            <img
              src="/workflow/nb-planche-suivi_v001.jpg"
              alt={t.alt}
              width={1600}
              height={559}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption className="mono">{t.caption}</figcaption>
        </figure>
        <ul className="workflow-volets">
          {t.volets.map((volet) => (
            <li key={volet.title}>
              <h3 className="display">{volet.title}</h3>
              <p>{volet.work}</p>
              <p className="workflow-deliverable">
                <span className="mono">{t.receive}</span> {volet.deliverable}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
