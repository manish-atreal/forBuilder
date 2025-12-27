import { Box, ExternalLink, MousePointer, RotateCcw, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ========== EDITABLE: WebGL Experience Configuration ========== */
const webglConfig = {
  sectionTitle: "Virtual Experience",
  sectionSubtitle: "EXPLORE IN 3D",
  description: "Take an immersive virtual tour of our project. Experience the luxury and grandeur from the comfort of your home with our interactive 3D walkthrough.",
  buttonText: "Launch 3D Experience",
  webglUrl: "https://your-webgl-experience-url.com", // Replace with your WebGL URL
  previewImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2070&q=80",
  features: [
    {
      icon: MousePointer,
      title: "Interactive Navigation",
      description: "Click and drag to explore every corner",
    },
    {
      icon: ZoomIn,
      title: "Zoom & Pan",
      description: "Get up close with detailed views",
    },
    {
      icon: RotateCcw,
      title: "360° View",
      description: "Complete panoramic experience",
    },
  ],
};

const WebGLSection = () => {
  const handleLaunchExperience = () => {
    window.open(webglConfig.webglUrl, "_blank");
  };

  return (
    <section id="webgl" className="section-padding bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-block text-sm font-body text-primary font-semibold tracking-widest uppercase mb-4 animate-fade-in">
              {webglConfig.sectionTitle}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-slide-up">
              {webglConfig.sectionSubtitle}
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
              {webglConfig.description}
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {webglConfig.features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 animate-slide-up"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button 
              size="xl" 
              onClick={handleLaunchExperience}
              className="animate-slide-up"
              style={{ animationDelay: "0.5s" }}
            >
              <Box className="w-5 h-5" />
              {webglConfig.buttonText}
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>

          {/* Preview Image */}
          <div className="order-1 lg:order-2 animate-slide-left">
            <div className="relative group cursor-pointer" onClick={handleLaunchExperience}>
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-strong">
                <img
                  src={webglConfig.previewImage}
                  alt="3D Experience Preview"
                  className="w-full h-80 lg:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                    <Box className="w-10 h-10 text-primary-foreground" />
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-card rounded-xl shadow-medium p-4 border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground text-sm">Interactive</p>
                    <p className="text-xs text-muted-foreground">3D Tour</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebGLSection;
