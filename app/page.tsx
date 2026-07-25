import Header from "./components/Header";
import Hero from "./components/Hero";
import MissionSection from "./components/MissionSection";
import IngredientsSection from "./components/IngredientsSection";
import StatsSection from "./components/StatsSection";
import FlavorSection from "./components/FlavorSection";
import LineupSection from "./components/LineupSection";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-ink">
      <Header />
      <main>
        <Hero />
        <MissionSection />
        <IngredientsSection />
        <StatsSection />
        <FlavorSection />
        <LineupSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
