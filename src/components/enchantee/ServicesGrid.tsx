import { MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { reserveService } from "@/lib/whatsapp";

const ServicesGrid = () => (
  <section id="servicios" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-accent mb-3">
          Nuestros servicios
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
          Tratamientos que enamoran
        </h2>
        <p className="font-body text-foreground/60 max-w-xl mx-auto">
          Técnica profesional, productos premium y un trato cercano para realzar tu belleza natural.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
        {SERVICES.map((s, idx) => {
          const isUnsplash = s.image.includes("images.unsplash.com");
          const base = isUnsplash ? s.image.split("?")[0] : null;
          const srcSet = base
            ? `${base}?auto=format&fit=crop&w=400&q=70 400w, ${base}?auto=format&fit=crop&w=600&q=75 600w, ${base}?auto=format&fit=crop&w=900&q=80 900w`
            : undefined;
          return (
          <article
            key={s.id}
            className="group bg-card rounded-2xl md:rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-smooth flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={s.image}
                srcSet={srcSet}
                sizes="(min-width: 1024px) 22vw, 48vw"
                alt={s.name}
                width={900}
                height={675}
                loading={idx < 2 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={idx < 2 ? "high" : "auto"}
                className={`w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700 ${s.id === "delineado-permanente" ? "object-left" : "object-center"}`}
              />
            </div>


            <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1">
              <h3 className="font-display text-base sm:text-lg md:text-xl text-foreground mb-1.5 leading-snug">
                {s.name}
              </h3>
              <p className="font-body text-xs sm:text-sm text-foreground/60 mb-4 leading-relaxed line-clamp-3">
                {s.description}
              </p>

              <div className="mt-auto">
                <div className="mb-3 sm:mb-4">
                  <span className="font-display font-semibold text-xl sm:text-2xl md:text-2xl text-primary">
                    {s.priceLabel}
                  </span>
                </div>

                <a
                  href={reserveService(s.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 sm:py-3 px-2 rounded-full bg-gradient-rose text-primary-foreground shadow-soft hover:shadow-elegant hover:scale-[1.02] transition-smooth font-body text-xs sm:text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">Reservar por WhatsApp</span>
                  <span className="sm:hidden">Reservar</span>
                </a>
              </div>
            </div>
          </article>
          );
        })}

      </div>
    </div>
  </section>
);

export default ServicesGrid;
