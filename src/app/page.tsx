import Hero from "@/components/Hero";
import FeaturedAuctions from "@/components/FeaturedAuctions";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 w-full">
      <Hero />
      <FeaturedAuctions />
    </div>
  );
}
