import { Instagram, Facebook, MessageCircle, MapPin } from "lucide-react";

const OWNER_PHONE =
  (import.meta.env.VITE_OWNER_PHONE as string | undefined) ?? "+5351234567";
const wa = `https://wa.me/${OWNER_PHONE.replace(/[^\d]/g, "")}`;

const Contact = () => (
  <section id="contacto" className="py-24 bg-gradient-hero">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-accent mb-3">
          Visítanos
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground">
          Contacto & Ubicación
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        <div className="bg-card rounded-3xl p-8 shadow-soft">
          <div className="flex items-start gap-4 mb-8">
            <MapPin className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-display text-xl text-foreground mb-1">Dirección</h3>
              <p className="font-body text-foreground/70">La Habana, Vedado · Cuba</p>
            </div>
          </div>

          <h3 className="font-display text-xl text-foreground mb-4">Síguenos</h3>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-rose text-primary-foreground font-body text-sm shadow-soft hover:shadow-elegant transition-smooth"
            >
              <Instagram className="w-4 h-4" /> Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-secondary text-foreground font-body text-sm shadow-soft hover:shadow-elegant transition-smooth"
            >
              <Facebook className="w-4 h-4" /> Facebook
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-gold text-white font-body text-sm shadow-gold hover:scale-105 transition-smooth"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-elegant aspect-square md:aspect-auto">
          <iframe
            title="Mapa Enchantée"
            src="https://www.google.com/maps?q=23.1331,-82.3838&hl=es&z=15&output=embed"
            className="w-full h-full min-h-[300px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
