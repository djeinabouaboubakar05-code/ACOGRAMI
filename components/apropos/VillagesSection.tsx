import Link from "next/link";
import { VILLAGES } from "@/lib/data/villages";

export function VillagesSection() {
  return (
    <section className="py-16 border-b border-zinc-200 dark:border-zinc-800">
      <div className="text-center mb-12">
        <span className="text-sm font-bold tracking-widest text-[#D97736] uppercase mb-2 block">
          NOS VILLAGES
        </span>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Les 16 villages du Grand Mifi
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400">
          L&apos;ACOGRAMI regroupe des membres issus de 16 villages du
          département de la Mifi. Chaque village est représenté par un
          responsable désigné au sein de l&apos;association.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 justify-center">
        {VILLAGES.map((village, idx) => (
          <Link
            key={village}
            href={`#${village.toLowerCase()}`}
            className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1"
          >
            <div
              className="h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-xl bg-cover bg-center shadow-sm group-hover:shadow-md transition-shadow"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=200&auto=format&fit=crop&sig=${idx}')`,
              }}
            />
            <span className="text-xs sm:text-sm font-semibold text-center text-zinc-800 group-hover:text-[#D97736] dark:text-zinc-200">
              {village}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
