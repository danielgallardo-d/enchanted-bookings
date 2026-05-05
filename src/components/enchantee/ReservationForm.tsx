import { useState } from "react";
import { Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { z } from "zod";
import { useCart, formatCUP } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

// Número de la dueña — editable. En producción puedes usar import.meta.env.VITE_OWNER_PHONE
const OWNER_PHONE =
  (import.meta.env.VITE_OWNER_PHONE as string | undefined) ?? "+5351234567";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tu nombre es muy corto")
    .max(80, "Máximo 80 caracteres"),
  phone: z
    .string()
    .trim()
    .min(7, "Teléfono inválido")
    .max(20, "Teléfono inválido")
    .regex(/^[+\d\s-]+$/, "Sólo dígitos, espacios, + o -"),
});

const ReservationForm = () => {
  const { items, remove, total, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      toast({
        title: "Tu lista está vacía",
        description: "Añade al menos un servicio antes de reservar.",
        variant: "destructive",
      });
      return;
    }

    const parsed = schema.safeParse({ name, phone });
    if (!parsed.success) {
      toast({
        title: "Revisa el formulario",
        description: parsed.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }

    const lines = items.map((i) => `· ${i.name} (${i.priceLabel})`).join("\n");
    const message = `Hola, soy ${parsed.data.name}. Quiero reservar los siguientes servicios:\n${lines}\n\nTotal: ${formatCUP(total)}\nMi teléfono es: ${parsed.data.phone}\n\nPor favor, confirmen disponibilidad.`;

    const cleanPhone = OWNER_PHONE.replace(/[^\d]/g, "");
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="reserva" className="py-24 bg-secondary/40">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-accent mb-3">
            Mis reservas
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Pedir Reserva
          </h2>
          <p className="font-body text-foreground/60">
            Revisa tus servicios y completa tus datos. Te contactaremos por WhatsApp.
          </p>
        </div>

        <div className="bg-card rounded-3xl shadow-elegant p-6 md:p-10">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary mb-4">
                <ShoppingBag className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-2">
                Tu lista está vacía
              </h3>
              <p className="font-body text-foreground/60">
                Añade servicios desde la sección de arriba para comenzar.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-border mb-6">
                {items.map((i) => (
                  <li key={i.id} className="flex items-center gap-4 py-4">
                    <img
                      src={i.image}
                      alt={i.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg text-foreground truncate">
                        {i.name}
                      </p>
                      <p className="font-body text-primary font-semibold">
                        {i.priceLabel}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(i.id)}
                      className="p-2 rounded-full hover:bg-destructive/10 text-destructive transition-smooth"
                      aria-label={`Eliminar ${i.name}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between py-4 border-t border-border mb-6">
                <span className="font-display text-xl text-foreground">Total</span>
                <span className="font-display text-3xl font-bold text-primary">
                  {formatCUP(total)}
                </span>
              </div>

              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="text-sm text-foreground/50 hover:text-destructive font-body mb-6 transition-smooth"
                >
                  Vaciar lista
                </button>
              )}
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-body text-sm text-foreground/70 mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={80}
                placeholder="María González"
                className="w-full px-5 py-4 rounded-2xl border border-input bg-background font-body focus:outline-none focus:ring-2 focus:ring-primary/40 transition-smooth"
                required
              />
            </div>
            <div>
              <label className="block font-body text-sm text-foreground/70 mb-2">
                Número de teléfono *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={20}
                placeholder="+53 5XXXXXXX"
                className="w-full px-5 py-4 rounded-2xl border border-input bg-background font-body focus:outline-none focus:ring-2 focus:ring-primary/40 transition-smooth"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-3 py-5 rounded-full bg-gradient-rose text-primary-foreground font-body font-semibold text-lg shadow-elegant hover:shadow-gold hover:scale-[1.01] transition-smooth"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir la reservación
            </button>
            <p className="text-center text-xs font-body text-foreground/50">
              Se abrirá WhatsApp con tu mensaje listo para enviar.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;
