import { HeroCarousel } from "@/components/HeroCarousel";
import { MissionShowcase } from "@/components/MissionShowcase";
import { OfferShowcase } from "@/components/OfferShowcase";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <MissionShowcase />
      <OfferShowcase />
    </>
  );
}
