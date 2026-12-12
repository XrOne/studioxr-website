import type { Metadata } from "next";
import HomePage from "../../page";
import IntroGoutte from "@/components/IntroGoutte";

/**
 * Aperçu de l'ouverture « goutte » au-dessus de l'accueil actuel, pour
 * validation par Charly. Page non indexée : l'accueil (/) n'est pas modifié.
 */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Aperçu de l'ouverture",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return (
    <>
      <IntroGoutte />
      <HomePage params={params} />
    </>
  );
}
