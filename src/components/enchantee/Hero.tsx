import { Sparkles } from "lucide-react";

const Hero = () => {
  const scrollToServices = () =>
    document.querySelector("#servicios")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-24"
    >
      {/* Decorative blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl" />

      <div className="container mx-auto relative z-10 text-center px-4">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-soft mb-8">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="font-body text-xs tracking-[0.25em] uppercase text-foreground/70">
            +10 años de experiencia
          </span>
        </div>

        <h1 className="font-script text-7xl sm:text-8xl md:text-[10rem] text-primary leading-none mb-2">
          Enchantée
        </h1>
        <p className="font-display text-xl md:text-2xl text-foreground/80 italic mb-8">
          Salón de Belleza & Arte Corporal
        </p>

        <p className="font-body text-lg md:text-xl text-foreground/70 max-w-xl mx-auto mb-12">
          Realza tu belleza natural <span className="text-accent font-semibold">desde 2013</span>
        </p>

        <button
          onClick={scrollToServices}
          className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-rose text-primary-foreground font-body font-medium text-lg shadow-elegant hover:shadow-gold transition-smooth hover:scale-105"
        >
          Ver servicios
          <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-smooth" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
