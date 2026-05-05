import { CartProvider } from "@/context/CartContext";
import Header from "@/components/enchantee/Header";
import Hero from "@/components/enchantee/Hero";
import ServicesGrid from "@/components/enchantee/ServicesGrid";
import ReservationForm from "@/components/enchantee/ReservationForm";
import Reviews from "@/components/enchantee/Reviews";
import Contact from "@/components/enchantee/Contact";
import Footer from "@/components/enchantee/Footer";

const Index = () => (
  <CartProvider>
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <ReservationForm />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  </CartProvider>
);

export default Index;
