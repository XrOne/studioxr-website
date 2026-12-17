/**
 * Textes de la page /brief et du formulaire, par langue.
 *
 * Les VALEURS des options (long-metrage, sfx…) ne changent jamais : seules
 * les étiquettes affichées sont traduites. Le brief reçu par l'équipe reste
 * en français (formatBriefText), avec la langue du site en plus.
 */
import type { Locale } from "../config";
import {
  BRIEF_MESSAGES_FR,
  BUDGETS,
  DEADLINES,
  NEEDS,
  PROJECT_TYPES,
  type BriefMessages,
  type BriefOption,
} from "@/lib/brief";

type Labels = Record<string, string>;

/** Remplace l'étiquette de chaque option ; valeur inconnue → étiquette FR. */
function relabel(options: BriefOption[], labels?: Labels): BriefOption[] {
  if (!labels) return options;
  return options.map((o) => ({ value: o.value, label: labels[o.value] ?? o.label }));
}

interface OptionLabels {
  projectTypes: Labels;
  needs: Labels;
  deadlines: Labels;
  budgets: Labels;
}

const OPTION_LABELS: Partial<Record<Locale, OptionLabels>> = {
  en: {
    projectTypes: {
      "long-metrage": "Feature film",
      "serie-tv": "TV series",
      plateforme: "Streaming / VOD series or film",
      "court-metrage": "Short film",
      pub: "Commercial / brand film",
      workflow: "AI workflow for your teams",
      autre: "Other",
    },
    needs: {
      storyboard: "Storyboard & previz",
      hybride: "Hybrid shoot (AI shots + live action)",
      sfx: "SFX / VFX",
      "plans-ia": "AI shots or sequences",
      "direction-artistique": "Moodboard & art direction",
      "workflow-ia": "AI workflow for your teams",
    },
    deadlines: {
      urgent: "Under 2 weeks",
      "1-mois": "Within 1 month",
      "1-3-mois": "1 to 3 months",
      flexible: "No fixed date",
    },
    budgets: {
      "lt-10k": "Under €10k",
      "10-50k": "€10k to €50k",
      "50-150k": "€50k to €150k",
      "gt-150k": "Over €150k",
      inconnu: "To be defined together",
    },
  },
  es: {
    projectTypes: {
      "long-metrage": "Largometraje",
      "serie-tv": "Serie de TV",
      plateforme: "Serie o película para plataforma (streaming, VOD)",
      "court-metrage": "Cortometraje",
      pub: "Publicidad / film de marca",
      workflow: "Workflow IA para sus equipos",
      autre: "Otro",
    },
    needs: {
      storyboard: "Storyboard y previsualización",
      hybride: "Rodaje híbrido (planos IA + planos rodados)",
      sfx: "SFX / VFX",
      "plans-ia": "Planos o secuencias IA",
      "direction-artistique": "Moodboard y dirección de arte",
      "workflow-ia": "Workflow IA para sus equipos",
    },
    deadlines: {
      urgent: "Menos de 2 semanas",
      "1-mois": "En 1 mes",
      "1-3-mois": "De 1 a 3 meses",
      flexible: "Sin fecha fija",
    },
    budgets: {
      "lt-10k": "Menos de 10 k€",
      "10-50k": "De 10 a 50 k€",
      "50-150k": "De 50 a 150 k€",
      "gt-150k": "Más de 150 k€",
      inconnu: "Por definir juntos",
    },
  },
  ar: {
    projectTypes: {
      "long-metrage": "فيلم سينمائي طويل",
      "serie-tv": "مسلسل تلفزيوني",
      plateforme: "مسلسل أو فيلم لمنصة بث (VOD)",
      "court-metrage": "فيلم قصير",
      pub: "إعلان / فيلم للعلامة التجارية",
      workflow: "سير عمل بالذكاء الاصطناعي لفرقكم",
      autre: "غير ذلك",
    },
    needs: {
      storyboard: "ستوري بورد وتصوّر مسبق",
      hybride: "تصوير هجين (لقطات بالذكاء الاصطناعي + لقطات مصوّرة)",
      sfx: "مؤثرات خاصة / بصرية (SFX / VFX)",
      "plans-ia": "لقطات أو مشاهد بالذكاء الاصطناعي",
      "direction-artistique": "لوحة إلهام وإدارة فنية",
      "workflow-ia": "سير عمل بالذكاء الاصطناعي لفرقكم",
    },
    deadlines: {
      urgent: "أقل من أسبوعين",
      "1-mois": "خلال شهر",
      "1-3-mois": "من شهر إلى 3 أشهر",
      flexible: "بلا موعد محدد",
    },
    budgets: {
      "lt-10k": "أقل من 10 آلاف يورو",
      "10-50k": "من 10 إلى 50 ألف يورو",
      "50-150k": "من 50 إلى 150 ألف يورو",
      "gt-150k": "أكثر من 150 ألف يورو",
      inconnu: "نحدّده معًا",
    },
  },
};

export function briefOptions(locale: Locale) {
  const l = OPTION_LABELS[locale];
  return {
    projectTypes: relabel(PROJECT_TYPES, l?.projectTypes),
    needs: relabel(NEEDS, l?.needs),
    deadlines: relabel(DEADLINES, l?.deadlines),
    budgets: relabel(BUDGETS, l?.budgets),
  };
}

export const BRIEF_MESSAGES: Record<Locale, BriefMessages> = {
  fr: BRIEF_MESSAGES_FR,
  en: {
    projectType: "Choose a project type.",
    needs: "Choose at least one need.",
    deadline: "Choose a timeframe.",
    budget: "Choose a range (or “to be defined”).",
    nameMissing: "Your name, so we know who to reply to.",
    nameTooLong: "Name too long.",
    emailMissing: "Your email, so we can reply.",
    emailInvalid: "This email doesn't look valid.",
    companyTooLong: "Company name too long.",
    phoneTooLong: "Number too long.",
    messageTooLong: (max) => `${max} characters maximum.`,
    consent: "Required so we can get back to you.",
  },
  es: {
    projectType: "Elija un tipo de proyecto.",
    needs: "Elija al menos una necesidad.",
    deadline: "Indique un plazo.",
    budget: "Indique un rango (o «por definir»).",
    nameMissing: "Su nombre, para saber a quién responder.",
    nameTooLong: "Nombre demasiado largo.",
    emailMissing: "Su e-mail, para poder responderle.",
    emailInvalid: "Este e-mail no parece válido.",
    companyTooLong: "Nombre de empresa demasiado largo.",
    phoneTooLong: "Número demasiado largo.",
    messageTooLong: (max) => `${max} caracteres como máximo.`,
    consent: "Necesario para poder contactarle.",
  },
  ar: {
    projectType: "اختاروا نوع المشروع.",
    needs: "اختاروا حاجة واحدة على الأقل.",
    deadline: "حدّدوا المهلة.",
    budget: "حدّدوا نطاقًا (أو «نحدّده معًا»).",
    nameMissing: "اسمكم، لنعرف لمن نردّ.",
    nameTooLong: "الاسم طويل جدًا.",
    emailMissing: "بريدكم الإلكتروني، لنتمكّن من الرد.",
    emailInvalid: "يبدو أن هذا البريد الإلكتروني غير صالح.",
    companyTooLong: "اسم الشركة طويل جدًا.",
    phoneTooLong: "الرقم طويل جدًا.",
    messageTooLong: (max) => `${max} حرف كحدّ أقصى.`,
    consent: "ضروري لكي نتمكّن من التواصل معكم.",
  },
};

export interface BriefFormCopy {
  formAria: string;
  q1: string;
  q2: string;
  q2Hint: string;
  q3: string;
  q4: string;
  q4Hint: string;
  q5: string;
  q5Hint: string;
  q5Placeholder: string;
  q6: string;
  about: string;
  aboutHint: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  optional: string;
  honeypot: string;
  consent: string;
  privacy: string;
  submit: string;
  sending: string;
  responseTime: string;
  errorGeneric: string;
  errorNetwork: string;
  errorDelivery: string;
  errorRateLimit: string;
  mailSubject: string;
  sentEyebrow: string;
  thanks: (firstName: string) => string;
  sentBody: string;
  sentFaster: string;
  sentFasterBody: string;
  bookSlot: string;
  proposeSlot: string;
  backHome: string;
}

export const BRIEF_FORM_COPY: Record<Locale, BriefFormCopy> = {
  fr: {
    formAria: "Formulaire de brief projet",
    q1: "1. Quel est votre projet ?",
    q2: "2. De quoi avez-vous besoin ?",
    q2Hint: "Plusieurs choix possibles.",
    q3: "3. Pour quand ?",
    q4: "4. Quel budget envisagez-vous ?",
    q4Hint: "Une fourchette suffit. Elle nous aide à vous proposer la bonne approche.",
    q5: "5. En deux phrases, votre idée",
    q5Hint: "Facultatif. Un lien de référence est bienvenu.",
    q5Placeholder:
      "Ex. : série 6 × 52 min pour une plateforme, 15 plans SFX à prévisualiser avant le tournage de mars.",
    q6: "6. Comment vous joindre ?",
    about: "Parlez-nous de vous",
    aboutHint: "Votre rôle, votre société, vos projets en cours.",
    name: "Nom et prénom",
    email: "E-mail professionnel",
    company: "Entreprise",
    phone: "Téléphone",
    optional: " (facultatif)",
    honeypot: "Site web",
    consent:
      "J'accepte que Jenial utilise ces informations pour me recontacter au sujet de mon projet.",
    privacy: "Confidentialité",
    submit: "Envoyer mon brief",
    sending: "Envoi…",
    responseTime: "Réponse sous 48 h ouvrées. Sans engagement.",
    errorGeneric: "Une erreur est survenue. Réessayez, ou écrivez-nous par e-mail.",
    errorNetwork: "Connexion impossible. Réessayez, ou écrivez-nous par e-mail.",
    errorDelivery:
      "Votre brief n'a pas pu être transmis. Écrivez-nous directement par e-mail, on vous répond sous 24 h.",
    errorRateLimit: "Trop de tentatives. Réessayez dans quelques minutes.",
    mailSubject: "Brief Jenial",
    sentEyebrow: "BRIEF REÇU",
    thanks: (n) => `MERCI, ${n}.`,
    sentBody:
      "On lit votre brief et on revient vers vous sous 48 h ouvrées avec une première proposition.",
    sentFaster: "Vous voulez aller plus vite ?",
    sentFasterBody: "Réservez directement 30 minutes avec l'équipe.",
    bookSlot: "Réserver un créneau",
    proposeSlot: "Proposer un créneau",
    backHome: "Retour à l'accueil",
  },
  en: {
    formAria: "Project brief form",
    q1: "1. What's your project?",
    q2: "2. What do you need?",
    q2Hint: "Several choices possible.",
    q3: "3. When for?",
    q4: "4. What budget do you have in mind?",
    q4Hint: "A range is enough. It helps us suggest the right approach.",
    q5: "5. Your idea, in two sentences",
    q5Hint: "Optional. A reference link is welcome.",
    q5Placeholder:
      "E.g. 6 × 52 min series for a streamer, 15 SFX shots to previz before the March shoot.",
    q6: "6. How can we reach you?",
    about: "Tell us about you",
    aboutHint: "Your role, your company, your current projects.",
    name: "Full name",
    email: "Work email",
    company: "Company",
    phone: "Phone",
    optional: " (optional)",
    honeypot: "Website",
    consent: "I agree that Jenial may use this information to contact me about my project.",
    privacy: "Privacy",
    submit: "Send my brief",
    sending: "Sending…",
    responseTime: "Reply within 2 business days. No commitment.",
    errorGeneric: "Something went wrong. Try again, or email us.",
    errorNetwork: "Couldn't connect. Try again, or email us.",
    errorDelivery: "Your brief couldn't be sent. Email us directly, we reply within 24 hours.",
    errorRateLimit: "Too many attempts. Try again in a few minutes.",
    mailSubject: "Jenial brief",
    sentEyebrow: "BRIEF RECEIVED",
    thanks: (n) => `THANK YOU, ${n}.`,
    sentBody:
      "We'll read your brief and get back to you within 2 business days with a first proposal.",
    sentFaster: "Want to move faster?",
    sentFasterBody: "Book 30 minutes with the team right away.",
    bookSlot: "Book a slot",
    proposeSlot: "Suggest a slot",
    backHome: "Back to home",
  },
  es: {
    formAria: "Formulario de brief de proyecto",
    q1: "1. ¿Cuál es su proyecto?",
    q2: "2. ¿Qué necesita?",
    q2Hint: "Puede elegir varias opciones.",
    q3: "3. ¿Para cuándo?",
    q4: "4. ¿Qué presupuesto contempla?",
    q4Hint: "Basta con un rango. Nos ayuda a proponerle el enfoque adecuado.",
    q5: "5. Su idea, en dos frases",
    q5Hint: "Opcional. Un enlace de referencia es bienvenido.",
    q5Placeholder:
      "Ej.: serie de 6 × 52 min para una plataforma, 15 planos SFX que previsualizar antes del rodaje de marzo.",
    q6: "6. ¿Cómo contactarle?",
    about: "Háblenos de usted",
    aboutHint: "Su función, su empresa, sus proyectos en curso.",
    name: "Nombre y apellidos",
    email: "E-mail profesional",
    company: "Empresa",
    phone: "Teléfono",
    optional: " (opcional)",
    honeypot: "Sitio web",
    consent:
      "Acepto que Jenial utilice esta información para contactarme sobre mi proyecto.",
    privacy: "Privacidad",
    submit: "Enviar mi brief",
    sending: "Enviando…",
    responseTime: "Respuesta en 48 h hábiles. Sin compromiso.",
    errorGeneric: "Se ha producido un error. Inténtelo de nuevo o escríbanos por e-mail.",
    errorNetwork: "No hay conexión. Inténtelo de nuevo o escríbanos por e-mail.",
    errorDelivery:
      "No se ha podido enviar su brief. Escríbanos directamente por e-mail, le respondemos en 24 h.",
    errorRateLimit: "Demasiados intentos. Inténtelo de nuevo en unos minutos.",
    mailSubject: "Brief Jenial",
    sentEyebrow: "BRIEF RECIBIDO",
    thanks: (n) => `GRACIAS, ${n}.`,
    sentBody:
      "Leemos su brief y le respondemos en 48 h hábiles con una primera propuesta.",
    sentFaster: "¿Quiere ir más rápido?",
    sentFasterBody: "Reserve directamente 30 minutos con el equipo.",
    bookSlot: "Reservar una cita",
    proposeSlot: "Proponer una cita",
    backHome: "Volver al inicio",
  },
  ar: {
    formAria: "استمارة موجز المشروع",
    q1: "1. ما هو مشروعكم؟",
    q2: "2. ماذا تحتاجون؟",
    q2Hint: "يمكن اختيار أكثر من إجابة.",
    q3: "3. متى؟",
    q4: "4. ما الميزانية التي تتصوّرونها؟",
    q4Hint: "يكفي نطاق تقريبي. يساعدنا على اقتراح المقاربة المناسبة.",
    q5: "5. فكرتكم في جملتين",
    q5Hint: "اختياري. نرحّب برابط مرجعي.",
    q5Placeholder:
      "مثال: مسلسل من 6 حلقات × 52 دقيقة لمنصة بث، و15 لقطة مؤثرات خاصة نريد تصوّرها مسبقًا قبل تصوير شهر مارس.",
    q6: "6. كيف نتواصل معكم؟",
    about: "حدّثونا عنكم",
    aboutHint: "دوركم، شركتكم، مشاريعكم الحالية.",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني المهني",
    company: "الشركة",
    phone: "الهاتف",
    optional: " (اختياري)",
    honeypot: "الموقع الإلكتروني",
    consent: "أوافق على أن تستخدم Jenial هذه المعلومات للتواصل معي بشأن مشروعي.",
    privacy: "الخصوصية",
    submit: "إرسال الموجز",
    sending: "جارٍ الإرسال…",
    responseTime: "نردّ خلال يومَي عمل. دون أي التزام.",
    errorGeneric: "حدث خطأ. حاولوا مجددًا أو راسلونا عبر البريد الإلكتروني.",
    errorNetwork: "تعذّر الاتصال. حاولوا مجددًا أو راسلونا عبر البريد الإلكتروني.",
    errorDelivery:
      "تعذّر إرسال موجزكم. راسلونا مباشرة عبر البريد الإلكتروني، ونردّ خلال 24 ساعة.",
    errorRateLimit: "محاولات كثيرة. حاولوا مجددًا بعد بضع دقائق.",
    mailSubject: "موجز Jenial",
    sentEyebrow: "تم استلام الموجز",
    thanks: (n) => `شكرًا، ${n}.`,
    sentBody: "سنقرأ موجزكم ونعود إليكم خلال يومَي عمل بمقترح أوّلي.",
    sentFaster: "تريدون التقدّم أسرع؟",
    sentFasterBody: "احجزوا مباشرة 30 دقيقة مع الفريق.",
    bookSlot: "حجز موعد",
    proposeSlot: "اقتراح موعد",
    backHome: "العودة إلى الصفحة الرئيسية",
  },
};

export interface BriefPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1a: string;
  h1b: string;
  h1accent: string;
  sub: string;
  nextTitle: string;
  steps: readonly (readonly [string, string])[];
  talk: string;
  book: string;
  requestCall: string;
  requestCallSubject: string;
}

export const BRIEF_PAGE_COPY: Record<Locale, BriefPageCopy> = {
  fr: {
    title: "Démarrer un projet",
    description:
      "Long métrage, série TV, plateforme : storyboard, tournage hybride, SFX, workflow IA. Décrivez votre projet en 2 minutes, proposition sous 48 h ou 30 minutes avec l'équipe Jenial.",
    eyebrow: "ÉTAPE 01 · BRIEF",
    h1a: "PARLEZ-NOUS",
    h1b: "DE VOTRE",
    h1accent: "PROJET.",
    sub: "Six questions, deux minutes. Pas besoin de savoir comment ça marche : c'est notre travail.",
    nextTitle: "ET ENSUITE ?",
    steps: [
      ["48 h", "On lit votre brief et on vous envoie une première proposition : approche, budget, planning."],
      ["30 min", "Un appel pour affiner ensemble. On vous dit ce qu'on peut faire, et ce qu'on déconseille."],
      ["Go", "Vous validez, on lance l'étape 02 : la direction artistique."],
    ],
    talk: "Plutôt en parler de vive voix ?",
    book: "Réserver 30 min",
    requestCall: "Demander un appel",
    requestCallSubject: "Demande de rendez-vous",
  },
  en: {
    title: "Start a project",
    description:
      "Feature film, TV series, streaming: storyboard, hybrid shoot, SFX, AI workflow. Describe your project in 2 minutes, get a proposal within 48 hours or 30 minutes with the Jenial team.",
    eyebrow: "STEP 01 · BRIEF",
    h1a: "TELL US",
    h1b: "ABOUT YOUR",
    h1accent: "PROJECT.",
    sub: "Six questions, two minutes. No need to know how it works: that's our job.",
    nextTitle: "WHAT HAPPENS NEXT?",
    steps: [
      ["48 h", "We read your brief and send a first proposal: approach, budget, schedule."],
      ["30 min", "A call to refine it together. We tell you what we can do, and what we'd advise against."],
      ["Go", "You sign off, we start step 02: art direction."],
    ],
    talk: "Rather talk it through?",
    book: "Book 30 min",
    requestCall: "Request a call",
    requestCallSubject: "Meeting request",
  },
  es: {
    title: "Empezar un proyecto",
    description:
      "Largometraje, serie de TV, plataforma: storyboard, rodaje híbrido, SFX, workflow IA. Describa su proyecto en 2 minutos y reciba una propuesta en 48 h, o hable 30 minutos con el equipo de Jenial.",
    eyebrow: "ETAPA 01 · BRIEF",
    h1a: "HÁBLENOS",
    h1b: "DE SU",
    h1accent: "PROYECTO.",
    sub: "Seis preguntas, dos minutos. No necesita saber cómo funciona: ese es nuestro trabajo.",
    nextTitle: "¿Y DESPUÉS?",
    steps: [
      ["48 h", "Leemos su brief y le enviamos una primera propuesta: enfoque, presupuesto, calendario."],
      ["30 min", "Una llamada para afinarlo juntos. Le decimos lo que podemos hacer y lo que le desaconsejamos."],
      ["Go", "Usted valida y arrancamos la etapa 02: la dirección de arte."],
    ],
    talk: "¿Prefiere hablarlo de viva voz?",
    book: "Reservar 30 min",
    requestCall: "Solicitar una llamada",
    requestCallSubject: "Solicitud de cita",
  },
  ar: {
    title: "ابدأوا مشروعًا",
    description:
      "فيلم طويل، مسلسل تلفزيوني، منصة بث: ستوري بورد، تصوير هجين، مؤثرات خاصة، سير عمل بالذكاء الاصطناعي. صِفوا مشروعكم في دقيقتين، واحصلوا على مقترح خلال 48 ساعة أو جلسة من 30 دقيقة مع فريق Jenial.",
    eyebrow: "المرحلة 01 · الموجز",
    h1a: "حدّثونا",
    h1b: "عن",
    h1accent: "مشروعكم.",
    sub: "ستة أسئلة، دقيقتان. لا حاجة لمعرفة طريقة العمل: هذه مهمتنا.",
    nextTitle: "وماذا بعد؟",
    steps: [
      ["48 س", "نقرأ موجزكم ونرسل إليكم مقترحًا أوّليًا: المقاربة، الميزانية، الجدول الزمني."],
      ["30 د", "مكالمة لنضبط التفاصيل معًا. نقول لكم ما نستطيع فعله، وما لا ننصح به."],
      ["انطلاق", "توافقون، فنبدأ المرحلة 02: الإدارة الفنية."],
    ],
    talk: "تفضّلون الحديث مباشرة؟",
    book: "احجزوا 30 دقيقة",
    requestCall: "طلب مكالمة",
    requestCallSubject: "طلب موعد",
  },
};
