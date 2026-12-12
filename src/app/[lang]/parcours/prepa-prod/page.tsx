import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Link from "next/link";
import Realisations from "@/components/Realisations";
import { Offers, type Offer } from "@/components/Offers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: "Prépa prod",
    description: "Découpage technique, storyboard, animatique, essais sur vos repérages et dossier visuel pour le financement, à partir de votre scénario.",
    path: "/parcours/prepa-prod",
  });
}

const offers: Offer[] = [
  {
    name: "Découper et storyboarder",
    problem: "Le scénario est prêt, mais personne ne voit encore les plans. Le tournage ne peut pas se préparer.",
    work: "Découpage technique séquence par séquence : valeur de plan, axe, mouvement, optique. Puis une image par plan. Sur Ado, 19 pages de scénario ont donné 245 plans.",
    deliverable: "Le découpage en tableur et le storyboard en PDF, numérotés comme votre scénario.",
  },
  {
    name: "Monter une animatique",
    problem: "Vérifier le rythme et la durée d’une séquence avant de la tourner.",
    work: "Les plans du storyboard montés à leur durée réelle, avec voix témoin et son temporaire. Mouvements de caméra simulés si besoin.",
    deliverable: "L’animatique en MP4, et l’EDL pour la reprendre dans votre montage.",
  },
  {
    name: "Tester vos repérages",
    problem: "Un décor trouvé, mais impossible de savoir s’il marche à l’heure, dans la lumière et la saison du scénario.",
    work: "Essais de cadre, de lumière, d’heure et de saison sur vos photos de repérage. Premières pistes de décor à construire ou de VFX.",
    deliverable: "Des planches par décor, avec les options à valider par la réalisation et l’image.",
  },
  {
    name: "Convaincre les financeurs",
    problem: "Un dossier CNC, un diffuseur ou un coproducteur à convaincre, avant d’avoir tourné une image.",
    work: "Images clés, bible visuelle des personnages et des décors, teaser ou séquence test.",
    deliverable: "Les images en haute définition, la bible en PDF, le teaser en ProRes et MP4.",
  },
  {
    name: "Dépouiller et chiffrer",
    problem: "Estimer les journées et le coût des effets dès la première version du scénario.",
    work: "Dépouillement par séquence : rôles, décors, accessoires, figuration, effets. Hypothèses de journées et chiffrage des variantes, validés par la production.",
    deliverable: "Le dépouillement en tableur et les éléments pour le devis prévisionnel du dossier CNC.",
  },
  {
    name: "Analyser le scénario",
    problem: "Des incohérences de continuité ou de personnages repérées trop tard, en tournage.",
    work: "Lecture de structure et de continuité, fiches de personnages, pistes de casting à valider avec la direction de casting.",
    deliverable: "Une note d’analyse et une bible des personnages. Le scénario peut être traité en local, sans sortir de nos machines.",
  },
];

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-03.jpg" alt="" /><div className="wrap">
        <p className="context">Prépa prod</p>
        <h1 tabIndex={-1}>Voir votre film avant de le tourner.</h1>
        <p className="intro">À partir du scénario et de vos photos de repérage : découpage, storyboard, animatique, essais de décors et dossier visuel pour le financement.</p>
        <div className="lead-links"><Link className="button" href="/brief">Parler de mon projet</Link><a href="#realisations">Voir les réalisations</a></div>
      </div></header>
      <Realisations />
      <Offers id="prepa-services" title="Ce qu’on prépare avec vous" intro="Une fiche par livrable. Vous ne prenez que ce dont la production a besoin." offers={offers} />
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Vos documents restent confidentiels</h2><p>Selon les exigences de confidentialité, un LLM peut traiter localement le scénario et les documents de production. Les obligations de transparence applicables au contenu livré sont examinées séparément avec la production. <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=fr">Règlement européen sur l’IA, article 50</a>.</p></div>
        <Link className="button secondary" href="/manifeste">Lire les engagements du studio</Link>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/tournage">Tournage</Link><Link className="button secondary" href="/parcours/post-prod">Post-prod</Link></div></div></section>
    </article>
  );
}
