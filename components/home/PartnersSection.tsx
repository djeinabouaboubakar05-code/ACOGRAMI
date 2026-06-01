export function PartnersSection() {
  return (
    <section className="border-t border-zinc-200 bg-white py-16 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-acogrami-green dark:text-white">
          Nos partenaires
        </h2>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400">
           logos et
          noms des partenaires.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex h-20 w-40 items-center justify-center rounded-xl border border-dashed border-zinc-300 text-xs text-zinc-400 dark:border-zinc-600"
            >
              Partenaire {i}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
