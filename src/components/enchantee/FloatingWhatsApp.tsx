import { MessageCircle } from "lucide-react";
import { reserveGeneral } from "@/lib/whatsapp";

const FloatingWhatsApp = () => (
  <a
    href={reserveGeneral()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Reservar por WhatsApp"
    className="fixed bottom-6 right-6 z-50 group"
  >
    <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
    <span className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-rose text-primary-foreground shadow-elegant hover:shadow-gold transition-smooth group-hover:scale-110">
      <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
    </span>
  </a>
);

export default FloatingWhatsApp;
