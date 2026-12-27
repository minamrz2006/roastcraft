import Hero from "@/components/Hero";
import CoffeeLots from "@/components/CoffeeLots";
import Quote from "@/components/Quote";
import { quotes } from "@/data/quotes";

export default function BeansPage() {
  return (
    <main className="min-h-screen bg-[#0b0907]">
      <Hero
        image="/beans.jpg"
        label="CURRENT HARVEST"
        title={"Single-Origin\nHarvests"}
        description="Traceable lots from Ethiopia, Colombia, and Guatemala — selected for sweetness and clarity."
        height="480px"
      />

      <CoffeeLots />
      <Quote {...quotes.beans} />
    </main>
  );
}
