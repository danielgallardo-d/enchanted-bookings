import { Sparkles, MessageCircle } from "lucide-react";
import { reserveGeneral } from "@/lib/whatsapp";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80";

const Hero = () => (
  <section
    id="inicio"
    className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero pt-28 pb-16"
  >
    <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
    <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl" />

    <div className="container mx-auto relative z-10 px-4">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-soft mb-8">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="font-body text-xs tracking-[0.25em] uppercase text-foreground/70">
              +10 años de experiencia
            </span>
          </div>

          <h1 className="font-script text-7xl sm:text-8xl md:text-[8rem] text-primary leading-none mb-3">
            Enchantée
          </h1>
          <p className="font-display text-xl md:text-2xl text-foreground/80 italic mb-6">
            Salón de Belleza & Micropigmentación
          </p>

          <p className="font-body text-lg text-foreground/70 max-w-lg mx-auto lg:mx-0 mb-10">
            Belleza, precisión y cuidado profesional.
          </p>

          <a
            href={reserveGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-9 py-5 rounded-full bg-gradient-rose text-primary-foreground font-body font-medium text-lg shadow-elegant hover:shadow-gold transition-smooth hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Reservar por WhatsApp
          </a>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-2xl rounded-[3rem]" />
          <img
            src={HERO_IMAGE}
            alt="Salón de belleza Enchantée"
            className="relative w-full aspect-[4/5] object-cover rounded-[2.5rem] shadow-elegant"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
