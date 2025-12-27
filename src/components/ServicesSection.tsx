import { Building2, HardHat, Ruler, Wrench, Home, Layers } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    description: "Large-scale commercial projects from office buildings to retail complexes with cutting-edge design.",
  },
  {
    icon: Home,
    title: "Residential Development",
    description: "Custom homes and residential communities built with quality craftsmanship and modern amenities.",
  },
  {
    icon: Ruler,
    title: "Architectural Design",
    description: "Innovative architectural solutions that blend form, function, and sustainability seamlessly.",
  },
  {
    icon: HardHat,
    title: "Project Management",
    description: "End-to-end project oversight ensuring on-time delivery within budget specifications.",
  },
  {
    icon: Wrench,
    title: "Renovation & Remodeling",
    description: "Transform existing spaces with modern upgrades while preserving structural integrity.",
  },
  {
    icon: Layers,
    title: "Infrastructure Development",
    description: "Roads, bridges, and utilities built to last with advanced engineering standards.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-body text-primary text-sm uppercase tracking-widest mb-4">What We Offer</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
            OUR <span className="text-gradient">SERVICES</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Comprehensive construction solutions tailored to meet the unique demands of modern builders and developers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_hsl(38_92%_50%_/_0.1)]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl tracking-wide mb-3 text-foreground">{service.title}</h3>
              <p className="font-body text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
