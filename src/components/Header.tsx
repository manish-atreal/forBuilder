import { useState } from "react";
import { Menu, X, Building2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReraPopup from "./ReraPopup";

/* ========== EDITABLE: Navigation Links ========== */
const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "USPs", href: "#usps" },
  { name: "Experience", href: "#webgl" },
  { name: "Location", href: "#location" },
  { name: "Gallery", href: "#gallery" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

/* ========== EDITABLE: Logo Configuration ========== */
const logoConfig = {
  name: "SKYLINE",
  tagline: "DEVELOPERS",
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isReraOpen, setIsReraOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-soft">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-soft">
                <Building2 className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl tracking-wide text-foreground leading-tight">
                  {logoConfig.name}
                </span>
                <span className="text-xs text-muted-foreground font-body tracking-widest">
                  {logoConfig.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsReraOpen(true)}
                className="ml-2"
              >
                <FileText className="w-4 h-4" />
                RERA Details
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsReraOpen(true)}
              >
                <FileText className="w-5 h-5" />
              </Button>
              <button
                className="text-foreground p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-card border-b border-border transition-all duration-300 ${
            isMenuOpen ? "opacity-100 visible max-h-screen" : "opacity-0 invisible max-h-0"
          }`}
        >
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="font-body text-base text-muted-foreground hover:text-primary transition-colors duration-300 text-left py-3 border-b border-border/50 last:border-0"
              >
                {link.name}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <ReraPopup isOpen={isReraOpen} onClose={() => setIsReraOpen(false)} />
    </>
  );
};

export default Header;
