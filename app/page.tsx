import { Header } from "@/components/Header";
import { ScoresSection } from "@/components/ScoresSection";
import { StrengthsSection } from "@/components/StrengthsSection";
import { ProblemsSection } from "@/components/ProblemsSection";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Header />
      <ScoresSection />
      <StrengthsSection />
      <ProblemsSection />
      <Footer />
    </main>
  );
}
