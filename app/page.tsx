import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EnergyToCalm from "@/components/EnergyToCalm";
import BrandTransformation from "@/components/BrandTransformation";
import ProductShowcase from "@/components/ProductShowcase"; // <--- Add this import
import Ingredients from "@/components/Ingredients";
import NightRitual from "@/components/NightRitual";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <main className="bg-[#02040a] min-h-screen selection:bg-white/20 selection:text-white">
      <Navbar />
      
      {/* 1. Enter & See the Bottle */}
      <Hero />
      
      {/* 2. Understand the Twist */}
      <EnergyToCalm />
      <BrandTransformation />
      
      {/* 3. The Desire / Selling the Product (NEW) */}
      <ProductShowcase />
      
      {/* 4. Explore the Details */}
      <Ingredients />
      
      {/* 5. Experience the Ritual */}
      <NightRitual />
      
      {/* 6. Emotional Conclusion */}
      <FinalCTA />
    </main>
  );
}