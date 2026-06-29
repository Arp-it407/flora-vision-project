import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TopSellingPlants from "@/components/sections/TopSellingPlants";
import TrendingPlants from "@/components/sections/TrendingPlants";
import CustomerReviews from "@/components/sections/CustomerReviews";
import OxygenSection from "@/components/sections/OxygenSection";
import Footer from "@/components/layout/Footer";



export default function Home() {
  return (
    <main className="min-h-screen bg-[#102314] text-white">
      <Navbar />
      <Hero />
      <TrendingPlants />
      <TopSellingPlants/>
      <CustomerReviews />
      <OxygenSection />
      <Footer/>
    </main>
  );
}