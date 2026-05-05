const Footer = () => (
  <footer className="py-10 bg-background border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="font-script text-3xl text-primary">Enchantée</p>
      <p className="font-body text-sm text-foreground/60 mt-2">
        © {new Date().getFullYear()} Enchantée · Realzando tu belleza desde 2013
      </p>
    </div>
  </footer>
);

export default Footer;
