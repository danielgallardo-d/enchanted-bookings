import { Plus, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const ServicesGrid = () => {
  const { items, add } = useCart();

  return (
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
            Cada servicio está diseñado para realzar tu belleza con técnicas profesionales y productos premium.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((s) => {
            const inCart = items.some((i) => i.id === s.id);
            return (
              <article
                key={s.id}
                className="group bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-smooth flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={s.image}
                    alt={s.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
                  />
                  {s.oldPrice && (
                    <span className="absolute top-4 left-4 bg-gradient-gold text-white text-xs font-body font-semibold px-3 py-1 rounded-full shadow-gold">
                      Oferta
                    </span>
                  )}
                </div>

                <div className="p-5 md:p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg md:text-xl text-foreground mb-2 leading-snug">
                    {s.name}
                  </h3>
                  <p className="font-body text-xs md:text-sm text-foreground/60 mb-4 hidden md:block">
                    {s.description}
                  </p>

                  <div className="mt-auto">
                    <div className="flex items-baseline gap-2 mb-4">
                      {s.oldPrice && (
                        <span className="font-body text-sm text-foreground/40 line-through">
                          {s.oldPrice}
                        </span>
                      )}
                      <span className="font-display font-bold text-2xl md:text-3xl text-primary">
                        {s.priceLabel}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        add(s);
                        toast({
                          title: "Servicio añadido",
                          description: `${s.name} se agregó a tus reservas.`,
                        });
                      }}
                      disabled={inCart}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full font-body text-sm font-medium transition-smooth ${
                        inCart
                          ? "bg-secondary text-foreground/60 cursor-not-allowed"
                          : "bg-gradient-rose text-primary-foreground shadow-soft hover:shadow-elegant hover:scale-[1.02]"
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="w-4 h-4" /> Añadido
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" /> Pedir Reservación
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
