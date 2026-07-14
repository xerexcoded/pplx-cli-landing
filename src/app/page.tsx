import { Header, Footer } from "@/components/layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProvidersSection } from "@/components/sections/ProvidersSection";
import { WikiSection } from "@/components/sections/WikiSection";
import { KnowledgeSection } from "@/components/sections/KnowledgeSection";
import { QuickStartSection } from "@/components/sections/QuickStartSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f3eb]">
      <Header />
      <main>
        <HeroSection />
        <ProvidersSection />
        <WikiSection />
        <KnowledgeSection />
        <QuickStartSection />
      </main>
      <Footer />
    </div>
  );
}
