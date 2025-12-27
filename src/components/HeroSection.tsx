import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ========== EDITABLE: Hero Content Configuration ========== */
const heroConfig = {
  tagline: "Luxury Living Redefined",
  headline: "WHERE DREAMS",
  headlineAccent: "MEET REALITY",
  description: "Experience unparalleled luxury living with world-class amenities, breathtaking views, and architectural excellence that sets new standards in modern living.",
  primaryCTA: "Explore Now",
  secondaryCTA: "Watch Tour",
  backgroundImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2070&q=80",
  stats: [
    { value: "2500+", label: "Happy Families" },
    { value: "45", label: "Floors High" },
    { value: "5★", label: "Rated Project" },
    { value: "2025", label: "Possession" },
  ],
};

const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Animation */}
      <div className="absolute inset-0 animate-hero-image">
        <img
          src={heroConfig.backgroundImage}
          alt="Luxury Building"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/50 to-foreground/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-24">
        <div className="max-w-4xl">
          {/* Tagline */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm mb-8 animate-hero-text"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-primary-foreground font-body">{heroConfig.tagline}</span>
          </div>

          {/* Heading */}
          <h1 
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-6 text-primary-foreground animate-hero-text"
            style={{ animationDelay: "0.4s" }}
          >
            {heroConfig.headline}
            <span className="block text-accent mt-2">{heroConfig.headlineAccent}</span>
          </h1>

          {/* Description */}
          <p 
            className="font-body text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed animate-hero-text"
            style={{ animationDelay: "0.6s" }}
          >
            {heroConfig.description}
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-start gap-4 animate-hero-text"
            style={{ animationDelay: "0.8s" }}
          >
            <Button variant="hero" onClick={() => scrollToSection("#contact")}>
              {heroConfig.primaryCTA}
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" onClick={() => scrollToSection("#gallery")}>
              <Play className="w-5 h-5" />
              {heroConfig.secondaryCTA}
            </Button>
          </div>

          {/* Stats */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pb-4 pt-8 border-t border-primary-foreground/20 animate-hero-text"
            style={{ animationDelay: "1s" }}
          >
            {heroConfig.stats.map((stat, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="font-display text-3xl md:text-4xl text-accent mb-1">{stat.value}</div>
                <div className="font-body text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-xs text-primary-foreground/60 uppercase tracking-widest font-body">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </div> */}
    </section>
  );
};

export default HeroSection;
