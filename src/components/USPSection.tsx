import { 
  Shield, 
  TreePine, 
  Zap, 
  Waves, 
  Car, 
  Building2, 
  Dumbbell, 
  GraduationCap,
  LucideIcon
} from "lucide-react";

/* ========== EDITABLE: USP Configuration ========== */
interface USPItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const uspConfig = {
  sectionTitle: "Why Choose Us",
  sectionSubtitle: "PROJECT HIGHLIGHTS",
  description: "Discover the exceptional features that make our project stand out from the rest. Every detail is crafted with your comfort and lifestyle in mind.",
  items: [
    {
      icon: Shield,
      title: "24/7 Security",
      description: "Multi-tier security with CCTV surveillance, access control, and trained personnel",
    },
    {
      icon: TreePine,
      title: "Green Spaces",
      description: "70% open area with landscaped gardens, jogging tracks, and meditation zones",
    },
    {
      icon: Zap,
      title: "Smart Homes",
      description: "IoT-enabled homes with automated lighting, climate control, and security systems",
    },
    {
      icon: Waves,
      title: "Infinity Pool",
      description: "Rooftop infinity pool with stunning city views and poolside lounge area",
    },
    {
      icon: Car,
      title: "Premium Parking",
      description: "Dedicated covered parking with EV charging stations for every resident",
    },
    {
      icon: Building2,
      title: "Business Center",
      description: "Co-working spaces with high-speed internet and conference facilities",
    },
    {
      icon: Dumbbell,
      title: "Fitness Studio",
      description: "State-of-the-art gym with personal trainers, yoga studio, and spa",
    },
    {
      icon: GraduationCap,
      title: "Kids Zone",
      description: "Safe play areas, learning center, and daycare facilities for children",
    },
  ] as USPItem[],
};

const USPSection = () => {
  return (
    <section id="usps" className="section-padding bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-dots-pattern opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-body text-primary font-semibold tracking-widest uppercase mb-4 animate-fade-in">
            {uspConfig.sectionTitle}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-slide-up">
            {uspConfig.sectionSubtitle}
          </h2>
          <p className="font-body text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: "0.1s" }}>
            {uspConfig.description}
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {uspConfig.items.map((item, index) => (
            <div
              key={index}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-slide-up"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPSection;
