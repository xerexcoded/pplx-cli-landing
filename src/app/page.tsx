import { Header, Footer } from "@/components/layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { RAGShowcaseSection } from "@/components/sections/RAGShowcaseSection";
import { InstallationSection } from "@/components/sections/InstallationSection";
import { CodeExamplesSection } from "@/components/sections/CodeExamplesSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RAGShowcaseSection />
        
        <InstallationSection />
        <CodeExamplesSection />
      </main>
      <Footer />
    </div>
  );
}
