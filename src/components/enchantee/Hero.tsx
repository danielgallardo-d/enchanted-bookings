import { Sparkles, MessageCircle } from "lucide-react";
import { reserveGeneral } from "@/lib/whatsapp";

const Hero = () => (
  <section
    id="inicio"
    className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-hero pt-28 pb-20"
  >
    {/* Decorative abstract elements */}
    <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
    <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl" />
    <div className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-accent/60 hidden md:block" />
    <div className="absolute bottom-1/4 left-1/5 w-1.5 h-1.5 rounded-full bg-primary/60 hidden md:block" />

    <div className="container mx-auto relative z-10 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-soft mb-8">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="font-body text-[10px] sm:text-xs tracking-[0.25em] uppercase text-foreground/70">
            +10 años de experiencia
          </span>
        </div>

        <h1 className="font-script text-7xl sm:text-8xl md:text-[10rem] text-primary leading-none mb-4">
          Enchantée
        </h1>

        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="h-px w-10 bg-accent/50" />
          <p className="font-display text-base sm:text-lg md:text-xl text-foreground/70 italic tracking-wide">
            Salón de Belleza & Micropigmentación
          </p>
          <span className="h-px w-10 bg-accent/50" />
        </div>

        <p className="font-body text-base md:text-lg text-foreground/70 max-w-xl mx-auto mb-10">
          Belleza, precisión y cuidado profesional.
        </p>

        <a
          href={reserveGeneral()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-9 py-5 rounded-full bg-gradient-rose text-primary-foreground font-body font-medium text-base md:text-lg shadow-elegant hover:shadow-gold transition-smooth hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          Reservar por WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
