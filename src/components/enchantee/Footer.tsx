const CREDIT_WHATSAPP = "https://wa.me/NUMERO_AQUI";

const Footer = () => (
  <footer className="py-10 bg-background border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="font-script text-3xl text-primary">Enchantée</p>
      <p className="font-body text-sm text-foreground/60 mt-2">
        © {new Date().getFullYear()} Enchantée · Realzando tu belleza desde 2013
      </p>
      <p className="font-body text-xs text-foreground/50 mt-4 tracking-wide">
        Creado por{" "}
        <a
          href={CREDIT_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent hover:text-primary transition-smooth underline-offset-4 hover:underline"
        >
          JDBG
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
