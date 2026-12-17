import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";

/**
 * Process en 6 étapes — version client, zéro jargon.
 * Chaque étape dit : ce qu'on fait, ce que vous recevez, et quand vous validez.
 */

/** Visuel d'une étape : uniquement des médias réels de nos projets. */
export type ProcessVisual =
  | { kind: "script"; slug: string; lines: string[]; meta: string }
  | { kind: "grid"; images: { src: string; alt: string }[]; caption: string }
  | { kind: "video"; src: string; poster: string; alt: string; caption: string }
  | { kind: "image"; src: string; alt: string; caption: string }
  | { kind: "formats"; src: string; alt: string; caption: string };

export interface ProcessStep {
  num: string;
  title: string;
  what: string;
  deliverable: string;
  /** true = point de validation client : rien ne passe à l'étape suivante sans votre accord. */
  checkpoint: boolean;
  visual: ProcessVisual;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Brief",
    what: "Vous nous dites ce que vous voulez montrer, à qui, où et pour quand. 30 minutes suffisent.",
    deliverable: "Une proposition claire : budget, planning, livrables.",
    checkpoint: true,
    visual: {
      kind: "script",
      slug: "EXT. Pont piscine du paquebot — Nuit",
      lines: ["Soirée blanche en pleine mer. Au restaurant, une star fête ses 70 ans.", "Une contagion gagne le navire, plan après plan."],
      meta: "Nuit blanche : 41 plans, 2 min 51",
    },
  },
  {
    num: "02",
    title: "Direction artistique",
    what: "On cherche le ton et l'esthétique : références, ambiances, premiers tests visuels.",
    deliverable: "2 à 3 pistes de style. Vous choisissez.",
    checkpoint: true,
    visual: {
      kind: "grid",
      images: [
        { src: "/realisations/nb-fiche-star.jpg", alt: "Fiche personnage de la star de 70 ans" },
        { src: "/realisations/nb-fiche-famille.jpg", alt: "Fiche des petits-enfants" },
        { src: "/realisations/nb-fiche-zombie.jpg", alt: "Fiche de référence du style des zombies" },
        { src: "/realisations/nb-fiche-horde.jpg", alt: "Test des zombies en situation sur le pont" },
      ],
      caption: "Nuit blanche : fiches personnages et zombies",
    },
  },
  {
    num: "03",
    title: "Images clés",
    what: "On fabrique chaque plan en image fixe, comme un storyboard final. Personnages et décors restent cohérents d'un plan à l'autre.",
    deliverable: "La planche de vos plans, à valider image par image.",
    checkpoint: true,
    visual: {
      kind: "image",
      src: "/realisations/nb-dj-cle_v002.jpg",
      alt: "Image clé du plan du DJ : sur sa table blanche, entre une colonne de lumière rose et une bleue, la horde se jette sur une invitée tombée sur les platines, la lune au-dessus de la mer",
      caption: "Nuit blanche, le plan du DJ : l’image clé",
    },
  },
  {
    num: "04",
    title: "Séquences",
    what: "Les images validées prennent vie, séquence par séquence : mouvements de caméra, personnages, SFX.",
    deliverable: "La livraison de vos plans, prêts pour le montage.",
    checkpoint: false,
    visual: {
      kind: "video",
      src: "/realisations/nb-dj-previz_v003.mp4",
      poster: "/realisations/nb-dj-previz_v002.jpg",
      alt: "Previz 3D du même plan : gros plan sur une main qui mixe, la caméra recule et découvre le DJ zombie, une invitée tombe sur sa table et la horde se jette sur elle",
      caption: "Le même plan, en previz 3D",
    },
  },
  {
    num: "05",
    title: "Post-production",
    what: "Montage, étalonnage, mixage, conformation. Comme sur une production classique.",
    deliverable: "Le film monté, à visionner avec nous.",
    checkpoint: true,
    visual: {
      kind: "video",
      src: "/realisations/nb-sequence-montee_v003.mp4",
      poster: "/realisations/nb-sequence-montee_v003.jpg",
      alt: "La séquence montée : une invitée mordue rouvre des yeux blancs, la piscine rouge vue d’en haut, une nageuse zombie sous l’eau, puis la horde qui enjambe le bastingage",
      caption: "La séquence montée",
    },
  },
  {
    num: "06",
    title: "Livraison",
    what: "On livre aux normes de votre diffusion : cinéma, TV ou plateforme, puis les déclinaisons promo si besoin. Les retouches sont prévues dès le départ.",
    deliverable: "Des masters prêts à diffuser, et vos sources archivées.",
    checkpoint: false,
    visual: {
      kind: "video",
      src: "/realisations/nb-sequence-piscine_v003.mp4",
      poster: "/realisations/nb-sequence-piscine_v003.jpg",
      alt: "La séquence de la piscine livrée en entier, 50 secondes : un baiser au bord du bassin, l’attaque des zombies sur le pont, le bar, le DJ, la piscine rouge, puis la horde qui descend le long de la coque",
      caption: "La séquence piscine livrée, en entier",
    },
  },
];


/** Textes traduits des étapes (même ordre que PROCESS_STEPS). Le français est dans PROCESS_STEPS. */
type StepCopy = {
  title: string; what: string; deliverable: string;
  /** script : [slug, ligne 1, ligne 2, meta] ; grid : [alt × 4, légende] ; image/vidéo : [alt, légende]. */
  visual: string[];
};

const STEP_COPY: Record<Exclude<Locale, "fr">, StepCopy[]> = {
  en: [
    { title: "Brief", what: "You tell us what you want to show, to whom, where and by when. 30 minutes is enough.", deliverable: "A clear proposal: budget, schedule, deliverables.",
      visual: ["EXT. CRUISE SHIP POOL DECK — NIGHT", "An all-white party at sea. In the restaurant, a star celebrates her 70th birthday.", "A contagion spreads through the ship, shot after shot.", "Nuit blanche: 41 shots, 2 min 51"] },
    { title: "Art direction", what: "We find the tone and the look: references, moods, first visual tests.", deliverable: "2 to 3 style directions. You choose.",
      visual: ["Character sheet of the 70-year-old star", "Grandchildren character sheet", "Zombie style reference sheet", "Zombie test on the deck", "Nuit blanche: character and zombie sheets"] },
    { title: "Key frames", what: "We create every shot as a still, like a final storyboard. Characters and sets stay consistent from shot to shot.", deliverable: "A board of your shots, to approve frame by frame.",
      visual: ["Key frame of the DJ shot: on his white booth, between a pink and a blue column of light, the horde pounces on a guest fallen onto the turntables, the moon above the sea", "Nuit blanche, the DJ shot: the key frame"] },
    { title: "Sequences", what: "The approved frames come to life, sequence by sequence: camera moves, characters, SFX.", deliverable: "Your shots delivered, ready for the edit.",
      visual: ["3D previz of the same shot: close-up of a hand mixing, the camera pulls back and reveals the zombie DJ, a guest falls onto his booth and the horde pounces on her", "The same shot, in 3D previz"] },
    { title: "Post-production", what: "Editing, color grading, sound mix, conform. Just like a traditional production.", deliverable: "The cut film, to watch together with us.",
      visual: ["The edited sequence: a bitten guest opens white eyes, the red pool from above, a zombie swimmer underwater, then the horde climbing over the railing", "The edited sequence"] },
    { title: "Delivery", what: "We deliver to your broadcaster's specs: cinema, TV or streaming platform, then promo versions if needed. Revisions are planned from the start.", deliverable: "Broadcast-ready masters, and your source files archived.",
      visual: ["The full pool sequence as delivered, 50 seconds: a kiss by the pool, the zombie attack on deck, the bar, the DJ, the red pool, then the horde climbing down the hull", "The full pool sequence, as delivered"] },
  ],
  es: [
    { title: "Brief", what: "Nos cuenta qué quiere mostrar, a quién, dónde y para cuándo. Bastan 30 minutos.", deliverable: "Una propuesta clara: presupuesto, calendario, entregables.",
      visual: ["EXT. CUBIERTA DE LA PISCINA DEL CRUCERO — NOCHE", "Fiesta blanca en alta mar. En el restaurante, una estrella celebra sus 70 años.", "Un contagio se extiende por el barco, plano a plano.", "Nuit blanche: 41 planos, 2 min 51"] },
    { title: "Dirección de arte", what: "Buscamos el tono y la estética: referencias, atmósferas, primeras pruebas visuales.", deliverable: "2 o 3 propuestas de estilo. Usted elige.",
      visual: ["Ficha de personaje de la estrella de 70 años", "Ficha de los nietos", "Ficha de referencia del estilo de los zombis", "Prueba de los zombis en situación en la cubierta", "Nuit blanche: fichas de personajes y zombis"] },
    { title: "Imágenes clave", what: "Creamos cada plano como imagen fija, como un storyboard final. Personajes y decorados se mantienen coherentes de un plano a otro.", deliverable: "La plancha de sus planos, para validar imagen por imagen.",
      visual: ["Imagen clave del plano del DJ: sobre su cabina blanca, entre una columna de luz rosa y otra azul, la horda se abalanza sobre una invitada caída sobre los platos, la luna sobre el mar", "Nuit blanche, el plano del DJ: la imagen clave"] },
    { title: "Secuencias", what: "Las imágenes validadas cobran vida, secuencia a secuencia: movimientos de cámara, personajes, SFX.", deliverable: "La entrega de sus planos, listos para el montaje.",
      visual: ["Previz 3D del mismo plano: primer plano de una mano que mezcla, la cámara retrocede y descubre al DJ zombi, una invitada cae sobre su cabina y la horda se abalanza sobre ella", "El mismo plano, en previz 3D"] },
    { title: "Posproducción", what: "Montaje, etalonaje, mezcla, conformado. Como en una producción clásica.", deliverable: "La película montada, para verla juntos.",
      visual: ["La secuencia montada: una invitada mordida abre unos ojos blancos, la piscina roja vista desde arriba, una nadadora zombi bajo el agua y la horda que salta la barandilla", "La secuencia montada"] },
    { title: "Entrega", what: "Entregamos según las normas de su difusión: cine, TV o plataforma, y después las versiones promocionales si hace falta. Los retoques están previstos desde el principio.", deliverable: "Másteres listos para emitir y sus fuentes archivadas.",
      visual: ["La secuencia de la piscina entregada completa, 50 segundos: un beso junto a la piscina, el ataque zombi en la cubierta, la barra, el DJ, la piscina roja y la horda que baja por el casco", "La secuencia de la piscina, completa"] },
  ],
  ar: [
    { title: "الموجز", what: "تخبروننا بما تريدون عرضه، ولمن، وأين، ومتى. تكفي 30 دقيقة.", deliverable: "عرض واضح: الميزانية، الجدول الزمني، المخرجات.",
      visual: ["خارجي. سطح المسبح في السفينة السياحية — ليل", "حفلة بيضاء في عرض البحر. في المطعم، نجمة تحتفل بعيد ميلادها السبعين.", "عدوى تجتاح السفينة، لقطةً بعد لقطة.", "Nuit blanche: ‏41 لقطة، 2:51 دقيقة"] },
    { title: "الإدارة الفنية", what: "نبحث عن النبرة والجمالية: مراجع، أجواء، أولى الاختبارات البصرية.", deliverable: "مقترحان أو ثلاثة للأسلوب، والاختيار لكم.",
      visual: ["بطاقة شخصية النجمة ذات السبعين عامًا", "بطاقة الأحفاد", "بطاقة مرجعية لأسلوب الزومبي", "اختبار الزومبي في موقعهم على سطح السفينة", "Nuit blanche: بطاقات الشخصيات والزومبي"] },
    { title: "الصور المفتاحية", what: "نصنع كل لقطة كصورة ثابتة، مثل ستوري بورد نهائي، وتبقى الشخصيات والديكورات متّسقة من لقطة إلى أخرى.", deliverable: "لوحة لقطاتكم، للمصادقة عليها صورةً صورة.",
      visual: ["الصورة المفتاحية للقطة الدي جي: على طاولته البيضاء، بين عمود ضوء وردي وآخر أزرق، ينقضّ الحشد على ضيفة سقطت على أجهزة الأسطوانات، والقمر فوق البحر", "Nuit blanche، لقطة الدي جي: الصورة المفتاحية"] },
    { title: "المشاهد", what: "تدبّ الحياة في الصور المعتمدة، مشهدًا بعد مشهد: حركات الكاميرا، الشخصيات، المؤثرات الخاصة.", deliverable: "تسليم لقطاتكم جاهزةً للمونتاج.",
      visual: ["تصوّر مسبق ثلاثي الأبعاد للّقطة نفسها: لقطة قريبة ليد تمزج الموسيقى، ترجع الكاميرا فتكشف الدي جي الزومبي، تسقط ضيفة على طاولته فينقضّ عليها الحشد", "اللقطة نفسها، بتصوّر مسبق ثلاثي الأبعاد"] },
    { title: "ما بعد الإنتاج", what: "المونتاج، تصحيح الألوان، المكساج، المطابقة. تمامًا كما في الإنتاج التقليدي.", deliverable: "الفيلم بعد المونتاج، لنشاهده معًا.",
      visual: ["المشهد بعد المونتاج: ضيفة معضوضة تفتح عينين بيضاوين، المسبح الأحمر من الأعلى، سبّاحة زومبي تحت الماء، ثم الحشد يتسلّق الدرابزين", "المشهد بعد المونتاج"] },
    { title: "التسليم", what: "نسلّم وفق معايير جهة العرض: سينما أو تلفزيون أو منصّة، ثم النسخ الترويجية عند الحاجة. والتعديلات مخطّط لها منذ البداية.", deliverable: "نسخ ماستر جاهزة للبث، مع أرشفة ملفاتكم المصدرية.",
      visual: ["مشهد المسبح كاملًا كما سُلِّم، 50 ثانية: قبلة عند المسبح، هجوم الزومبي على السطح، البار، الدي جي، المسبح الأحمر، ثم الحشد ينزل على طول هيكل السفينة", "مشهد المسبح كاملًا، كما سُلِّم"] },
  ],
};

/** Étapes dans la langue demandée (médias identiques, textes traduits). */
function localizedSteps(locale: Locale): ProcessStep[] {
  if (locale === "fr") return PROCESS_STEPS;
  return PROCESS_STEPS.map((step, i) => {
    const c = STEP_COPY[locale][i];
    const v = step.visual;
    let visual: ProcessVisual;
    switch (v.kind) {
      case "script":
        visual = { ...v, slug: c.visual[0], lines: [c.visual[1], c.visual[2]], meta: c.visual[3] };
        break;
      case "grid":
        visual = { ...v, images: v.images.map((im, k) => ({ ...im, alt: c.visual[k] })), caption: c.visual[v.images.length] };
        break;
      default:
        visual = { ...v, alt: c.visual[0], caption: c.visual[1] };
    }
    return { ...step, title: c.title, what: c.what, deliverable: c.deliverable, visual };
  });
}

const HEAD_COPY: Record<Locale, {
  eyebrow: string; title1: string; title2: string; sub: string; step: string;
  badge: string; receive: string; cta: string; ctaNote: string;
}> = {
  fr: { eyebrow: "PROCESS", title1: "DE L'IDÉE", title2: "AU FILM LIVRÉ.", sub: "Pas de boîte noire. Vous savez toujours où on en est, et rien n'avance sans votre feu vert aux étapes clés.", step: "Étape", badge: "Vous validez", receive: "Vous recevez", cta: "Commencer par le brief", ctaNote: "2 minutes pour remplir le brief. Réponse sous 48 h ouvrées." },
  en: { eyebrow: "PROCESS", title1: "FROM IDEA", title2: "TO DELIVERED FILM.", sub: "No black box. You always know where things stand, and nothing moves forward without your green light at the key stages.", step: "Step", badge: "You approve", receive: "You receive", cta: "Start with the brief", ctaNote: "2 minutes to fill in the brief. Reply within 48 business hours." },
  es: { eyebrow: "PROCESO", title1: "DE LA IDEA", title2: "A LA PELÍCULA ENTREGADA.", sub: "Nada de caja negra. Siempre sabe en qué punto estamos, y nada avanza sin su visto bueno en las etapas clave.", step: "Etapa", badge: "Usted valida", receive: "Usted recibe", cta: "Empezar por el brief", ctaNote: "2 minutos para rellenar el brief. Respuesta en 48 h laborables." },
  ar: { eyebrow: "منهجية العمل", title1: "من الفكرة", title2: "إلى الفيلم المُسلَّم.", sub: "لا صندوق أسود. تعرفون دائمًا أين وصلنا، ولا شيء يتقدّم دون موافقتكم في المراحل الأساسية.", step: "المرحلة", badge: "بموافقتكم", receive: "تستلمون", cta: "البدء بموجز المشروع", ctaNote: "دقيقتان لملء الموجز. نردّ خلال 48 ساعة عمل." },
};

interface ProcessProps {
  /** Afficher le bouton vers le brief en bas de section. */
  showCta?: boolean;
  locale?: Locale;
}

export default function Process({ showCta = true, locale = "fr" }: ProcessProps) {
  const t = HEAD_COPY[locale];
  const steps = localizedSteps(locale);
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      style={{ padding: "160px 0", background: "var(--air)" }}
    >
      <div className="container-x">
        <div className="section-eyebrow">
          <span className="mono">{t.eyebrow}</span>
        </div>
        <h2 id="process-title" className="display section-title">
          {t.title1}
          <br />
          {t.title2}
        </h2>
        <p className="section-sub">
          {t.sub}
        </p>

        <ol className="process-grid">
          {steps.map((s) => (
            <li key={s.num} className="process-step">
              <ProcessMedia visual={s.visual} />
              <div className="process-step-head">
              <h3 className="display process-title">
                <span className="sr-only">{t.step} {s.num} : </span>
                {s.title}
              </h3>
                {s.checkpoint && (
                  <span className="mono process-badge">{t.badge}</span>
                )}
              </div>
              <p className="process-what">{s.what}</p>
              <p className="process-deliverable">
                <span className="mono">{t.receive}</span>
                {s.deliverable}
              </p>
            </li>
          ))}
        </ol>

        {showCta && (
          <div className="process-cta">
            <Link href={localePath(locale, "/brief")} className="cta-btn cta-btn-lg">
              {t.cta}
            </Link>
            <span style={{ color: "var(--muted)", fontSize: 15 }}>
              {t.ctaNote}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

/** Visuel d'une étape, toujours au format 16:9 en tête de carte. */
function ProcessMedia({ visual }: { visual: ProcessVisual }) {
  if (visual.kind === "script") {
    return (
      <figure className="process-media">
        <div className="process-script">
          <p className="process-slug">{visual.slug}</p>
          {visual.lines.map((l) => <p key={l}>{l}</p>)}
        </div>
        <figcaption className="mono">{visual.meta}</figcaption>
      </figure>
    );
  }
  if (visual.kind === "grid") {
    return (
      <figure className="process-media">
        <div className="process-grid4">
          {visual.images.map((im) => (
            <img key={im.src} src={im.src} alt={im.alt} loading="lazy" width={480} height={270} />
          ))}
        </div>
        <figcaption className="mono">{visual.caption}</figcaption>
      </figure>
    );
  }
  if (visual.kind === "video") {
    return (
      <figure className="process-media">
        <video src={visual.src} poster={visual.poster} muted loop autoPlay playsInline preload="none" aria-label={visual.alt} />
        <figcaption className="mono">{visual.caption}</figcaption>
      </figure>
    );
  }
  if (visual.kind === "image") {
    return (
      <figure className="process-media">
        <img src={visual.src} alt={visual.alt} loading="lazy" width={960} height={540} />
        <figcaption className="mono">{visual.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="process-media">
      <div className="process-formats" role="img" aria-label={visual.alt}>
        <img src={visual.src} alt="" loading="lazy" className="f169" />
        <img src={visual.src} alt="" loading="lazy" className="f11" />
        <img src={visual.src} alt="" loading="lazy" className="f916" />
      </div>
      <figcaption className="mono">{visual.caption}</figcaption>
    </figure>
  );
}
