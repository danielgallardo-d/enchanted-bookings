import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#contacto", label: "Contacto" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <button onClick={() => go("#inicio")} className="flex flex-col items-start">
          <span className="font-script text-3xl text-primary leading-none">Enchantée</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-body">
            Beauty & Micropigmentación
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

        <button
          className="md:hidden p-2 rounded-full hover:bg-secondary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto flex flex-col py-4 px-4 gap-2">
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
