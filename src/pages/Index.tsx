import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import MostSearched from "@/components/sections/MostSearched";
import PromoBanners from "@/components/sections/PromoBanners";
import Hotels from "@/components/sections/Hotels";
import Activities from "@/components/sections/Activities";
import Cruises from "@/components/sections/Cruises";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <Hero />
      <MostSearched />
      <PromoBanners />
      <Hotels />
      <Activities />
      <Cruises />
    </main>
    <Footer />
  </div>
);

export default Index;
