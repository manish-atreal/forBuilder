import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ========== EDITABLE: Pricing Configuration ========== */
const pricingConfig = {
  sectionTitle: "Transparent Pricing",
  sectionSubtitle: "FIND YOUR HOME",
  description: "Choose from our range of thoughtfully designed apartments with flexible payment plans and no hidden costs.",
  
  plans: [
    {
      name: "2 BHK",
      size: "1,150 - 1,250 sq.ft.",
      price: "₹85 Lakhs",
      priceNote: "Starting Price",
      features: [
        "2 Bedrooms with attached bath",
        "Modular kitchen",
        "Living & dining area",
        "Balcony with city view",
        "1 Covered parking",
      ],
      popular: false,
    },
    {
      name: "3 BHK",
      size: "1,650 - 1,850 sq.ft.",
      price: "₹1.25 Cr",
      priceNote: "Starting Price",
      features: [
        "3 Bedrooms with attached bath",
        "Premium modular kitchen",
        "Spacious living area",
        "2 Balconies with views",
        "2 Covered parking",
        "Servant room",
      ],
      popular: false,
    },
    {
      name: "4 BHK",
      size: "2,450 - 2,850 sq.ft.",
      price: "₹2.15 Cr",
      priceNote: "Starting Price",
      features: [
        "4 Bedrooms with attached bath",
        "Luxury modular kitchen",
        "Grand living & dining",
        "Private terrace garden",
        "3 Covered parking",
        "Servant quarter",
        "Home automation",
      ],
      popular: false,
    },
  ],
  
  disclaimer: "* Prices are indicative and subject to change. Stamp duty, registration, and other statutory charges extra.",
};

const PricingSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="section-padding bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-body text-primary font-semibold tracking-widest uppercase mb-4 animate-fade-in">
            {pricingConfig.sectionTitle}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-slide-up">
            {pricingConfig.sectionSubtitle}
          </h2>
          <p className="font-body text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: "0.1s" }}>
            {pricingConfig.description}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pricingConfig.plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-6 lg:p-8 rounded-2xl border transition-all duration-300 animate-slide-up ${
                plan.popular
                  ? "bg-primary text-primary-foreground border-primary shadow-glow scale-105 lg:scale-110"
                  : "bg-card border-border hover:border-primary/30 hover-lift"
              }`}
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 bg-accent rounded-full shadow-medium">
                  <Sparkles className="w-4 h-4 text-accent-foreground" />
                  <span className="text-sm font-body font-semibold text-accent-foreground">Most Popular</span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3 className={`font-display text-3xl mb-2 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm font-body ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {plan.size}
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-6 pb-6 border-b border-current/20">
                <div className={`font-display text-4xl lg:text-5xl mb-1 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                  {plan.price}
                </div>
                <p className={`text-sm font-body ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.priceNote}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      plan.popular ? "bg-primary-foreground/20" : "bg-primary/10"
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? "text-primary-foreground" : "text-primary"}`} />
                    </div>
                    <span className={`text-sm font-body ${plan.popular ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                variant={plan.popular ? "secondary" : "default"}
                size="lg"
                className="w-full"
                onClick={scrollToContact}
              >
                Get Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-muted-foreground mt-10 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          {pricingConfig.disclaimer}
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
