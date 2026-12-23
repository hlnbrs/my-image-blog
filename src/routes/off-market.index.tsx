import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Layout } from "../components/site/Layout";
import courtyardPhoto from "../assets/off-market/37080/cour-interieure.webp.asset.json";

export const Route = createFileRoute("/off-market/")({
  head: () => ({
    meta: [
      { title: "Biens off market à Toulouse — Hélène Barroso" },
      {
        name: "description",
        content:
          "Découvrez les biens off market présentés par Hélène Barroso à Toulouse, avec leurs caractéristiques essentielles et un accès direct à chaque fiche.",
      },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { property: "og:title", content: "Biens off market à Toulouse — Hélène Barroso" },
      {
        property: "og:description",
        content:
          "Une sélection de biens à Toulouse, présentée avec les informations essentielles et un accès direct à chaque fiche.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OffMarketPage,
});

function OffMarketPage() {
  return (
    <Layout>
      <section className="border-b border-sable bg-ivoire">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-12 md:items-end md:py-24">
          <div className="md:col-span-7">
            <p className="eyebrow text-argile">Une sélection à découvrir</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-cerisier md:text-7xl">
              Biens off market
            </h1>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-graphite md:col-span-5">
            Des biens toulousains présentés avec précision, leurs caractéristiques essentielles et un accès direct à chaque fiche.
          </p>
        </div>
      </section>

      <section className="bg-creme">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <article className="border border-sable bg-card">
            <a
              href="/off-market/37080"
              aria-label="Découvrir le bien Bureaux sur cour"
              className="group block overflow-hidden border-b border-sable"
            >
              <img
                src={courtyardPhoto.url}
                alt="Cour intérieure de l’hôtel particulier, Bureaux sur cour à Toulouse"
                width={2048}
                height={1365}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.015] md:aspect-[16/10]"
              />
            </a>

            <div className="grid gap-10 p-7 md:grid-cols-12 md:gap-12 md:p-12">
              <div className="md:col-span-7">
                <p className="eyebrow text-argile">Toulouse · Quartier de la Bourse</p>
                <h2 className="mt-4 font-display text-4xl leading-tight text-charbon md:text-5xl">
                  Bureaux sur cour
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-graphite">
                  Local professionnel à rénover au premier étage d’un hôtel particulier du centre historique de Toulouse.
                </p>

                <dl className="mt-10 grid gap-6 border-y border-sable py-7 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-graphite">Surface Carrez</dt>
                    <dd className="mt-2 font-display text-2xl text-charbon">86,63 m²</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-graphite">Pièce principale</dt>
                    <dd className="mt-2 font-display text-2xl text-charbon">60,21 m²</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-graphite">Étage</dt>
                    <dd className="mt-2 font-display text-2xl text-charbon">1ᵉʳ · sans ascenseur</dd>
                  </div>
                </dl>
                <p className="mt-6 text-sm leading-relaxed text-graphite">
                  Deux grandes fenêtres cintrées sur cour, cheminée en marbre et sanitaires à créer.
                </p>
              </div>

              <div className="flex flex-col justify-between border-t border-sable pt-8 md:col-span-5 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-graphite">Prix honoraires inclus</p>
                  <p className="mt-3 font-display text-4xl text-cerisier md:text-5xl">241 500 €</p>
                  <p className="mt-5 text-sm leading-relaxed text-graphite">
                    Honoraires inclus à la charge de l’acquéreur<br />
                    230 000 € hors honoraires + 11 500 € TTC (5 %)
                  </p>
                </div>
                <a
                  href="/off-market/37080"
                  className="mt-10 inline-flex w-fit items-center gap-2 bg-cerisier px-6 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-ivoire transition-colors hover:bg-charbon"
                >
                  Découvrir le bien <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
}
