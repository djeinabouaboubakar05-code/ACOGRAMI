import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ACTUALITES_MOCK } from "@/lib/data/actualites";
import { HOME_IMAGES } from "@/lib/images/home";

export function LatestNews() {
  const latest = ACTUALITES_MOCK.slice(0, 3);

  return (
    <section className="bg-white py-20 lg:py-28 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Header Section */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Dernières actualités
          </h2>
          <Link
            href="/actualites"
            className="font-bold text-[#D97736] hover:text-[#b86129] flex items-center gap-1"
          >
            Voir toutes
          </Link>
        </div>

        {/* Grille d'actualités */}
        <div className="grid gap-8 md:grid-cols-3">
          {latest.map((item, idx) => {
            const dateObj = new Date(item.date);
            const day = dateObj.toLocaleDateString("fr-FR", { day: "2-digit" });
            const month = dateObj.toLocaleDateString("fr-FR", { month: "short" }).replace('.', '');

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-[#FDFDFD] shadow-md transition-all hover:shadow-xl dark:bg-zinc-800"
              >
                {/* Image & Date overlay - Version corrigée avec Image de Next.js */}
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={HOME_IMAGES.news[idx % HOME_IMAGES.news.length]}
                    alt={item.titre}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                  />

                  {/* Badge Date */}
                  <div className="absolute top-4 left-4 bg-[#D97736] text-white flex flex-col items-center justify-center w-14 h-14 rounded shadow-lg z-10">
                    <span className="text-xl font-black leading-none">{day}</span>
                    <span className="text-xs font-medium uppercase mt-0.5">{month}</span>
                  </div>
                </div>

                {/* Contenu */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-bold text-xl text-zinc-900 dark:text-white mb-3 line-clamp-2">
                    {item.titre}
                  </h3>
                  <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-300 mb-6 flex-1">
                    {item.extrait}
                  </p>

                  <Link
                    href={`/actualites/${item.slug || item.id}`}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#D97736] hover:text-[#b86129] group-hover:gap-3 transition-all"
                  >
                    Lire l'article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}