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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        {SERVICES.map((s) => (
          <article
            key={s.id}
            className="group bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-smooth flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={s.image}
                alt={s.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
            </div>

            <div className="p-6 md:p-7 flex flex-col flex-1">
              <h3 className="font-display text-xl md:text-2xl text-foreground mb-2 leading-snug">
                {s.name}
              </h3>
              <p className="font-body text-sm text-foreground/60 mb-5 leading-relaxed">
                {s.description}
              </p>

              <div className="mt-auto">
                <div className="mb-5">
                  <span className="font-display font-semibold text-3xl text-primary">
                    {s.priceLabel}
                  </span>
                </div>

                <a
                  href={reserveService(s.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-rose text-primary-foreground shadow-soft hover:shadow-elegant hover:scale-[1.02] transition-smooth font-body text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  Reservar por WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesGrid;
