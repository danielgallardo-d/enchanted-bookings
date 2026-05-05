import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#reserva", label: "Reserva" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#contacto", label: "Contacto" },
];

const Header = () => {
  const { items } = useCart();
  const [open, setOpen] = useState(false);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4">
        <button onClick={() => go("#inicio")} className="flex flex-col items-start">
          <span className="font-script text-3xl text-primary leading-none">Enchantée</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-body">
            Beauty & Body Art
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-foreground/80 hover:text-primary transition-smooth"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go("#reserva")}
            className="relative p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
            aria-label="Mis reservas"
          >
            <ShoppingBag className="w-5 h-5" />
            {items.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-gold text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-semibold shadow-gold">
                {items.length}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2 rounded-full hover:bg-secondary"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto flex flex-col py-4 gap-2">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="py-2 text-left font-body text-foreground/80"
              >
                {l.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
