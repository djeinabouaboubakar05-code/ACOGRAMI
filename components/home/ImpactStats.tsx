"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HOME_IMAGES } from "@/lib/images/home";

const STATS = [
  {
    label: "Membres actifs",
    value: 150,
    suffix: "+",
    desc: "Une communauté engagée et solidaire",
    imgUrl: HOME_IMAGES.impact.members,
  },
  {
    label: "Bourses scolaires",
    value: 30,
    suffix: "",
    desc: "Des actions concrètes pour un avenir meilleur",
    imgUrl: HOME_IMAGES.impact.scholarships,
  },
  {
    label: "Projets villageois",
    value: 5,
    suffix: "",
    desc: "Des initiatives fédératrices pour nos villages",
    imgUrl: HOME_IMAGES.impact.projects,
  },
];

function useCountUp(target: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1500;
    const step = Math.max(1, Math.floor(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, active]);

  return count;
}

function StatCard({
  stat,
  active,
}: {
  stat: typeof STATS[0];
  active: boolean;
}) {
  const count = useCountUp(stat.value, active);

  return (
    <div className="bg-white rounded-2xl p-8 text-center flex flex-col items-center shadow-xl">
      {/* Image Cercle - Version corrigée avec Image de Next.js */}
      <div className="relative w-24 h-24 rounded-full mb-6 overflow-hidden border-4 border-white shadow-sm">
        <Image
          src={stat.imgUrl}
          alt={stat.label}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 96px, 96px"
        />
      </div>

      {/* Nombre */}
      <p className="text-4xl font-extrabold text-zinc-900 mb-2">
        {count}
        {stat.suffix}
      </p>

      {/* Titre */}
      <p className="text-lg font-bold text-acogrami-green mb-3">
        {stat.label}
      </p>

      {/* Description */}
      <p className="text-sm text-zinc-500 leading-relaxed">
        {stat.desc}
      </p>
    </div>
  );
}

export function ImpactStats() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-acogrami-green py-20 lg:py-28 text-white relative"
      aria-label="Notre impact"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-[#D97736] uppercase mb-2 block">
            NOTRE IMPACT
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold">Notre impact concret</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}