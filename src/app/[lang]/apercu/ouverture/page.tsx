import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "../../page";
import IntroGoutte from "@/components/IntroGoutte";

/**
 * Aperçu de l'ouverture « goutte » au-dessus de l'accueil actuel, pour
 * validation par Charly. Page non indexée : l'accueil (/) n'est pas modifié.
 * Travail en cours : visible sur les déploiements de prévisualisation de la
 * branche, jamais en production (404 sur studio.jenial.fr).
 */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Aperçu de l'ouverture",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <>
      <IntroGoutte />
      <HomePage params={params} />
    </>
  );
}
