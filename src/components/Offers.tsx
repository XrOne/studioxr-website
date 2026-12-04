/**
 * Fiches d'intervention des pages parcours : pour chaque offre, le problème
 * rencontré par l'équipe, ce qu'on fait concrètement et ce qui est livré.
 * Composant serveur, sans état. Styles dans production.css (préfixe .offer).
 */
export type Offer = {
  /** Nom de l'intervention, commence par un verbe. */
  name: string;
  /** Le cas concret côté production. */
  problem: string;
  /** Les opérations réalisées. */
  work: string;
  /** Ce qui est remis, avec le format. */
  deliverable: string;
};

export type Step = { title: string; text: string };

export function Offers({ id, title, intro, offers }: { id: string; title: string; intro?: string; offers: Offer[] }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-titre`}><div className="wrap">
      <div className="section-heading"><h2 id={`${id}-titre`} tabIndex={-1}>{title}</h2>{intro && <p>{intro}</p>}</div>
      <div className="offers">
        {offers.map((offer) => (
          <article className="offer" key={offer.name}>
            <h3>{offer.name}</h3>
            <dl>
              <dt>Le problème</dt><dd>{offer.problem}</dd>
              <dt>Ce qu’on fait</dt><dd>{offer.work}</dd>
              <dt>Vous recevez</dt><dd>{offer.deliverable}</dd>
            </dl>
          </article>
        ))}
      </div>
    </div></section>
  );
}

export function Steps({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section className="section"><div className="wrap">
      <div className="section-heading"><h2>{title}</h2></div>
      <ol className="steps">
        {steps.map((step, i) => (
          <li key={step.title}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><strong>{step.title}</strong><p>{step.text}</p></li>
        ))}
      </ol>
    </div></section>
  );
}
