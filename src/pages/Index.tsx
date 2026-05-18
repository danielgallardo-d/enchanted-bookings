import Header from "@/components/enchantee/Header";
import Hero from "@/components/enchantee/Hero";
import ServicesGrid from "@/components/enchantee/ServicesGrid";
import Reviews from "@/components/enchantee/Reviews";
import Contact from "@/components/enchantee/Contact";
import Footer from "@/components/enchantee/Footer";
import FloatingWhatsApp from "@/components/enchantee/FloatingWhatsApp";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <Hero />
      <ServicesGrid />
      <Reviews />
      <Contact />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default Index;
