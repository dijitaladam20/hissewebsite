import Academy from "@/components/Academy";
import DashboardPreview from "@/components/DashboardPreview";
import FeatureGrid from "@/components/FeatureGrid";
import FeatureZigzag from "@/components/FeatureZigzag";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import Navbar from "@/components/Navbar";
import StockSearch from "@/components/StockSearch";
import Testimonials from "@/components/Testimonials";
import Ticker from "@/components/Ticker";
import { getQuotes } from "@/lib/quotes";

export const revalidate = 60;

export default async function Home() {
  const { stocks } = await getQuotes();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StockSearch stocks={stocks} />
        <Ticker stocks={stocks.slice(0, 24)} />
        <DashboardPreview stocks={stocks} />
        <LogoBar />
        <FeatureZigzag />
        <FeatureGrid />
        <Testimonials />
        <Academy />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
