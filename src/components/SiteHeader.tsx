import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Häuser", href: "/haeuser" },
  { label: "Ausstattung", href: "/ausstattung" },
  { label: "Preise", href: "/preise" },
  { label: "Verfügbarkeit", href: "/verfuegbarkeit" },
  { label: "Lage", href: "/lage" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
];

const SiteHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="container-wide flex items-center justify-between h-16 md:h-20 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-2 group relative" aria-label="Startseite">
          <span className="absolute -inset-x-4 -inset-y-2 rounded-2xl bg-card border border-border shadow-soft pointer-events-none" />
          <span className="relative font-display text-xl md:text-2xl font-semibold text-foreground tracking-tight">
            Ferienhaus <span className="text-primary">Anja</span>
          </span>
          <span className="relative hidden sm:inline text-xs text-muted-foreground font-body">an der Ostsee</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 relative" aria-label="Hauptnavigation">
          <span className="absolute -inset-x-3 -inset-y-1.5 rounded-2xl bg-card border border-border shadow-soft pointer-events-none" />
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`relative px-3 py-2 rounded-lg text-sm font-medium font-display transition-colors ${
                location.pathname === item.href
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden relative p-2 rounded-xl bg-card text-foreground border border-border shadow-soft transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menü öffnen"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full right-0 w-full sm:w-64 bg-background shadow-xl border-b sm:border border-border sm:rounded-bl-2xl overflow-hidden"
            aria-label="Mobile Navigation"
          >
            <div className="px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`block px-4 py-3 rounded-lg text-base font-medium font-body transition-colors ${
                    location.pathname === item.href
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;