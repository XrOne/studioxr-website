import Header from "@/components/Header";
import Link from "next/link";
import "@/components/production.css";

export default function ProductionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">Aller au contenu</a>
      <Header />
      <main className="production phase-page" id="content" tabIndex={-1}>{children}</main>
      <footer className="phase-footer"><Link href="/#capacities">Parcours de production</Link><Link href="/manifeste">Manifeste</Link><Link href="/#cta-final">Contact</Link></footer>
    </>
  );
}
