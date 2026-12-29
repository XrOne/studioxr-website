import type { Locale } from "@/i18n/config";

interface Software {
  tag: string;
  title: string;
  intro: string;
  bullets: string[];
  href: string;
  hrefLabel: string;
}

interface PipelineStep {
  img: string;
  alt: string;
  title: string;
  desc: string;
}

// Section "outils IA propriétaires actifs" — Jenial + Cinemia.
// MIZIK a été déplacé vers la section Pionniers (preuve d'ADN XR, pas outil vendu aux productions).
const SOFTWARE_LINKS = [
  { title: "Jenial", href: "https://jenial.app", hrefLabel: "jenial.app →" },
  { title: "Cinemia", href: "https://jenial.app/cinemia", hrefLabel: "jenial.app/cinemia →" },
] as const;

const PIPELINE_IMAGES = [
  "/realisations/declics-1d-planche.jpg",
  "/realisations/perroquet-storyboard.jpg",
  "/realisations/nb-dj-previz.jpg",
  "/realisations/declics-1d-plan.jpg",
] as const;

type SoftwareCopy = Pick<Software, "tag" | "intro" | "bullets">;
type Copy = {
  eyebrow: string; t1: string; t2: string; t3: string; sub: string;
  softwares: [SoftwareCopy, SoftwareCopy];
  pipeline: Omit<PipelineStep, "img">[];
  pipeEyebrow: string; pipe1: string; pipe2: string;
  discover: string; demo: string; demoSubject: string;
};

const COPY: Record<Locale, Copy> = {
  fr: {
    eyebrow: "LOGICIELS", t1: "NOS OUTILS.", t2: "PAS CEUX", t3: "D'UN AUTRE.",
    sub: "Concevoir nos propres briques IA, c'est garantir qu'elles servent vos productions — du dépouillement à la post — pas l'inverse. R&D interne, projets clients, validation chefs de poste.",
    softwares: [
      { tag: "Suite logicielle GenAI cinéma", intro: "Visualisation IA pour la production audiovisuelle. Keyframes, références, séquences tests, continuité visuelle.",
        bullets: ["Timeline pro multi-providers", "Gestion des références & moodboards", "Dogma manager (charte de style projet)", "Cohérence inter-plans, raccords"] },
      { tag: "Module pré-production", intro: "L'IA appliquée à la pré-production audiovisuelle. Du scénario à la pré-séquence, sans toucher au tournage.",
        bullets: ["Dépouillement & découpage technique", "Storyboard 4 traitements (crayon, animation, photoréaliste, animatic)", "Previz décor / casting / prélighting", "Plan au sol caméra & électro, plan de feu", "Pré-séquence test (vidéo IA conforme au brief)"] },
    ],
    pipeline: [
      { alt: "Planche de découpage d'un plan de Déclics", title: "Dépouillement & découpage", desc: "Le scénario devient une liste de plans, de décors et de SFX à produire." },
      { alt: "Storyboard au crayon de La Voix du Perroquet", title: "Storyboard & animatic", desc: "Les plans clés dessinés, puis montés au bon rythme." },
      { alt: "Previz 3D du plan du DJ dans Nuit blanche", title: "Prévisualisation", desc: "Caméra, décor et lumière calés avant la réunion des chefs de poste." },
      { alt: "Plan final de Déclics issu de la même planche", title: "Pré-séquence test", desc: "Une séquence vidéo pour valider le concept avant le premier jour de tournage." },
    ],
    pipeEyebrow: "CINEMIA · PIPELINE PRÉ-PRODUCTION", pipe1: "DU SCRIPT AU PIXEL.", pipe2: "SANS RIEN CASSER.",
    discover: "Découvrir Cinemia", demo: "Demander une démo pré-production →", demoSubject: "Demande démo Cinemia — pré-production",
  },
  en: {
    eyebrow: "SOFTWARE", t1: "OUR TOOLS.", t2: "NOT SOMEONE", t3: "ELSE'S.",
    sub: "Building our own AI components means they serve your productions — from script breakdown to post — not the other way round. In-house R&D, client projects, validated by heads of department.",
    softwares: [
      { tag: "GenAI film software suite", intro: "AI visualization for film and TV production. Keyframes, references, test sequences, visual continuity.",
        bullets: ["Pro multi-provider timeline", "References & moodboards management", "Dogma manager (project style guide)", "Shot-to-shot consistency, continuity"] },
      { tag: "Pre-production module", intro: "AI applied to film and TV pre-production. From script to test sequence, without touching the shoot.",
        bullets: ["Script breakdown & shot list", "Storyboard in 4 treatments (pencil, animation, photoreal, animatic)", "Set / casting / pre-lighting previz", "Camera & electrical floor plan, lighting plot", "Test pre-sequence (AI video true to the brief)"] },
    ],
    pipeline: [
      { alt: "Shot breakdown board for a Déclics shot", title: "Breakdown & shot list", desc: "The script becomes a list of shots, sets and SFX to produce." },
      { alt: "Pencil storyboard for La Voix du Perroquet", title: "Storyboard & animatic", desc: "Key shots drawn, then cut to the right rhythm." },
      { alt: "3D previz of the DJ shot in Nuit blanche", title: "Previsualization", desc: "Camera, set and lighting locked before the heads-of-department meeting." },
      { alt: "Final Déclics shot from the same board", title: "Test pre-sequence", desc: "A video sequence to validate the concept before day one of the shoot." },
    ],
    pipeEyebrow: "CINEMIA · PRE-PRODUCTION PIPELINE", pipe1: "FROM SCRIPT TO PIXEL.", pipe2: "WITHOUT BREAKING ANYTHING.",
    discover: "Discover Cinemia", demo: "Request a pre-production demo →", demoSubject: "Cinemia demo request — pre-production",
  },
  es: {
    eyebrow: "SOFTWARE", t1: "NUESTRAS HERRAMIENTAS.", t2: "NO LAS", t3: "DE OTRO.",
    sub: "Diseñar nuestros propios módulos de IA garantiza que sirvan a sus producciones — del desglose a la posproducción — y no al revés. I+D propia, proyectos de clientes, validación de los jefes de equipo.",
    softwares: [
      { tag: "Suite de software GenAI para cine", intro: "Visualización con IA para la producción audiovisual. Keyframes, referencias, secuencias de prueba, continuidad visual.",
        bullets: ["Timeline profesional multiproveedor", "Gestión de referencias y moodboards", "Dogma manager (guía de estilo del proyecto)", "Coherencia entre planos, raccord"] },
      { tag: "Módulo de preproducción", intro: "La IA aplicada a la preproducción audiovisual. Del guion a la secuencia de prueba, sin tocar el rodaje.",
        bullets: ["Desglose y guion técnico", "Storyboard en 4 tratamientos (lápiz, animación, fotorrealista, animática)", "Previz de decorado / casting / preiluminación", "Planta de cámara y eléctricos, plano de luces", "Presecuencia de prueba (vídeo IA fiel al brief)"] },
    ],
    pipeline: [
      { alt: "Plancha de guion técnico de un plano de Déclics", title: "Desglose y guion técnico", desc: "El guion se convierte en una lista de planos, decorados y SFX por producir." },
      { alt: "Storyboard a lápiz de La Voix du Perroquet", title: "Storyboard y animática", desc: "Los planos clave dibujados y luego montados al ritmo adecuado." },
      { alt: "Previz 3D del plano del DJ en Nuit blanche", title: "Previsualización", desc: "Cámara, decorado y luz ajustados antes de la reunión de jefes de equipo." },
      { alt: "Plano final de Déclics salido de la misma plancha", title: "Presecuencia de prueba", desc: "Una secuencia en vídeo para validar el concepto antes del primer día de rodaje." },
    ],
    pipeEyebrow: "CINEMIA · PIPELINE DE PREPRODUCCIÓN", pipe1: "DEL GUION AL PÍXEL.", pipe2: "SIN ROMPER NADA.",
    discover: "Descubrir Cinemia", demo: "Solicitar una demo de preproducción →", demoSubject: "Solicitud de demo Cinemia — preproducción",
  },
  ar: {
    eyebrow: "البرمجيات", t1: "أدواتنا.", t2: "لا أدوات", t3: "غيرنا.",
    sub: "حين نصمّم مكوّنات الذكاء الاصطناعي بأنفسنا، نضمن أن تخدم إنتاجاتكم، من تفريغ السيناريو إلى ما بعد الإنتاج، لا العكس. بحث وتطوير داخلي، ومشاريع للعملاء، ومصادقة رؤساء الأقسام.",
    softwares: [
      { tag: "حزمة برمجيات للذكاء الاصطناعي التوليدي في السينما", intro: "تصوّر بالذكاء الاصطناعي للإنتاج السمعي البصري. إطارات مفتاحية، مراجع، مشاهد اختبارية، استمرارية بصرية.",
        bullets: ["خط زمني احترافي متعدّد المزوّدين", "إدارة المراجع ولوحات الإلهام", "Dogma manager (دليل أسلوب المشروع)", "اتّساق اللقطات وتطابقها"] },
      { tag: "وحدة ما قبل الإنتاج", intro: "الذكاء الاصطناعي في خدمة ما قبل الإنتاج السمعي البصري. من السيناريو إلى المشهد الاختباري، دون المساس بالتصوير.",
        bullets: ["تفريغ السيناريو والتقطيع الفني", "ستوري بورد بأربع معالجات (رصاص، تحريك، واقعي، أنيماتيك)", "تصوّر مسبق للديكور والممثلين والإضاءة", "المخطط الأرضي للكاميرا والكهرباء، ومخطط الإضاءة", "مشهد اختباري مسبق (فيديو بالذكاء الاصطناعي مطابق للموجز)"] },
    ],
    pipeline: [
      { alt: "لوحة التقطيع الفني للقطة من Déclics", title: "التفريغ والتقطيع الفني", desc: "يتحوّل السيناريو إلى قائمة باللقطات والديكورات والمؤثرات الخاصة المطلوب إنتاجها." },
      { alt: "ستوري بورد بالرصاص لفيلم La Voix du Perroquet", title: "الستوري بورد والأنيماتيك", desc: "رسم اللقطات المفتاحية، ثم مونتاجها بالإيقاع المناسب." },
      { alt: "تصوّر مسبق ثلاثي الأبعاد للقطة الدي جي في Nuit blanche", title: "التصوّر المسبق", desc: "ضبط الكاميرا والديكور والإضاءة قبل اجتماع رؤساء الأقسام." },
      { alt: "اللقطة النهائية من Déclics المستخرجة من اللوحة نفسها", title: "المشهد الاختباري المسبق", desc: "مشهد فيديو للمصادقة على الفكرة قبل أول يوم تصوير." },
    ],
    pipeEyebrow: "CINEMIA · سلسلة ما قبل الإنتاج", pipe1: "من السيناريو إلى البكسل.", pipe2: "دون أن نكسر شيئًا.",
    discover: "اكتشاف Cinemia", demo: "طلب عرض توضيحي لما قبل الإنتاج ←", demoSubject: "طلب عرض توضيحي لـ Cinemia — ما قبل الإنتاج",
  },
};

export default function Logiciels({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  const SOFTWARES: Software[] = SOFTWARE_LINKS.map((l, i) => ({ ...l, ...t.softwares[i] }));
  const PIPELINE_STEPS: PipelineStep[] = PIPELINE_IMAGES.map((img, i) => ({ img, ...t.pipeline[i] }));
  return (
    <section
      id="logiciels"
      aria-labelledby="logiciels-title"
      style={{
        padding: "160px 0",
        background: "var(--abysse)",
        color: "var(--air)",
      }}
    >
      <div className="container-x">
        <div className="section-eyebrow dark">
          <span className="mono">{t.eyebrow}</span>
        </div>
        <h2
          id="logiciels-title"
          className="display section-title"
          style={{ color: "var(--air)" }}
        >
          {t.t1}
          <br />
          {t.t2}
          <br />
          {t.t3}
        </h2>
        <p
          className="section-sub"
          style={{ color: "rgba(248,251,252,0.65)" }}
        >
          {t.sub}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 1,
            background: "var(--line-dark)",
            marginTop: 64,
            border: "1px solid var(--line-dark)",
          }}
        >
          {SOFTWARES.map((s) => (
            <div
              key={s.title}
              style={{
                padding: "48px 40px",
                background: "var(--abysse)",
                transition: "background .3s",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                className="mono"
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  background: "rgba(94,200,214,0.16)",
                  color: "var(--anse)",
                  marginBottom: 24,
                  alignSelf: "flex-start",
                }}
              >
                {s.tag}
              </span>
              <h3
                className="display"
                style={{
                  fontSize: 42,
                  color: "var(--air)",
                  marginBottom: 12,
                  letterSpacing: "0.02em",
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  color: "rgba(248,251,252,0.78)",
                  fontSize: 15,
                  marginBottom: 20,
                  lineHeight: 1.55,
                }}
              >
                {s.intro}
              </p>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  marginBottom: 28,
                }}
              >
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      paddingBlock: 8,
                      paddingInlineStart: 20,
                      fontSize: 13.5,
                      color: "rgba(248,251,252,0.72)",
                      lineHeight: 1.5,
                      borderTop: "1px solid var(--line-dark)",
                      position: "relative",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        insetInlineStart: 0,
                        top: 8,
                        color: "var(--corail)",
                        fontWeight: "bold",
                      }}
                    >
                      +
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: "auto",
                  color: "var(--anse)",
                  fontFamily:
                    "var(--font-jetbrains), JetBrains Mono, monospace",
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {s.hrefLabel}
              </a>
            </div>
          ))}
        </div>

        {/* === Pipeline pré-production Cinemia === */}
        <div
          id="cinemia"
          aria-labelledby="cinemia-pipeline-title"
          style={{ marginTop: 96 }}
        >
          <div className="section-eyebrow dark">
            <span className="mono">{t.pipeEyebrow}</span>
          </div>
          <h3
            id="cinemia-pipeline-title"
            className="display"
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              color: "var(--air)",
              marginBottom: 48,
              maxWidth: 920,
              letterSpacing: "0.01em",
            }}
          >
            {t.pipe1}
            <br />
            {t.pipe2}
          </h3>

          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 1,
              background: "var(--line-dark)",
              border: "1px solid var(--line-dark)",
            }}
          >
            {PIPELINE_STEPS.map((step) => (
              <li
                key={step.title}
                style={{
                  padding: "16px 16px 28px",
                  background: "var(--abysse)",
                }}
              >
                <img
                  src={step.img}
                  alt={step.alt}
                  loading="lazy"
                  width={480}
                  height={270}
                  style={{
                    display: "block",
                    width: "100%",
                    aspectRatio: "16 / 9",
                    objectFit: "cover",
                    marginBottom: 20,
                  }}
                />
                <h4
                  className="display"
                  style={{
                    fontSize: 20,
                    color: "var(--air)",
                    marginBottom: 12,
                    letterSpacing: "0.02em",
                  }}
                >
                  {step.title}
                </h4>
                <p
                  style={{
                    fontSize: 13.5,
                    color: "rgba(248,251,252,0.7)",
                    lineHeight: 1.55,
                  }}
                >
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>

          <div
            style={{
              marginTop: 56,
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              alignItems: "center",
            }}
          >
            <a
              href="https://jenial.app/cinemia"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-lg"
              style={{ background: "var(--corail)", color: "var(--abysse)" }}
            >
              {t.discover}
            </a>
            {/* TODO[forme-supabase] : remplacer par /api/lead-cinemia */}
            <a
              href={`mailto:contact@jenial.app?subject=${encodeURIComponent(t.demoSubject)}`}
              style={{
                color: "var(--anse)",
                fontFamily:
                  "var(--font-jetbrains), JetBrains Mono, monospace",
                fontSize: 13,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                borderBottom: "1px solid var(--anse)",
                paddingBottom: 4,
              }}
            >
              {t.demo}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
