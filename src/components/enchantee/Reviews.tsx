import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Camila R.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    text: "Un lugar precioso y muy profesional. Mis powder brows quedaron impecables, súper naturales.",
  },
  {
    name: "Adriana M.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    text: "El trato es encantador y la higiene impecable. Salí de mi facial con la piel como nueva.",
  },
  {
    name: "Lucía F.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    text: "La micropigmentación de labios superó todas mis expectativas. Volveré sin dudarlo.",
  },
];

const Reviews = () => (
  <section id="resenas" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-accent mb-3">
          Lo que dicen
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground">
          Clientas felices
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {REVIEWS.map((r) => (
          <article
            key={r.name}
            className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-elegant transition-smooth"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <p className="font-body text-foreground/80 italic mb-6 leading-relaxed">
              "{r.text}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={r.avatar}
                alt={r.name}
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-secondary"
              />

              <span className="font-display text-lg text-foreground">{r.name}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
