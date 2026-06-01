import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { VillagesGrid } from "@/components/home/VillagesGrid";
import { LatestNews } from "@/components/home/LatestNews";
import { ImpactStats } from "@/components/home/ImpactStats";
import { JoinCta } from "@/components/home/JoinCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <VillagesGrid />
      <ImpactStats />
      <LatestNews />
      <JoinCta />
    </>
  );
}
