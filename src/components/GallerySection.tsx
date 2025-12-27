import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ========== EDITABLE: Gallery Configuration ========== */
const galleryConfig = {
  sectionTitle: "Visual Journey",
  sectionSubtitle: "EXPERIENCE LUXURY",
  autoplayInterval: 5000, // milliseconds
  
  slides: [
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2070&q=80",
      title: "Grand Living Spaces",
      subtitle: "Luxury Interiors",
      description: "Experience the epitome of luxury with our thoughtfully designed living spaces featuring premium finishes and panoramic views.",
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2070&q=80",
      title: "Modern Kitchen",
      subtitle: "Culinary Excellence",
      description: "State-of-the-art modular kitchens with premium appliances, quartz countertops, and ample storage for the modern chef.",
    },
    {
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2070&q=80",
      title: "Serene Bedrooms",
      subtitle: "Restful Retreats",
      description: "Wake up to breathtaking views in our spacious bedrooms designed for ultimate comfort and relaxation.",
    },
    {
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=2070&q=80",
      title: "Stunning Exteriors",
      subtitle: "Architectural Marvel",
      description: "A landmark in the skyline with distinctive architecture that reflects modern elegance and timeless design.",
    },
    {
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2070&q=80",
      title: "Premium Amenities",
      subtitle: "World-Class Facilities",
      description: "Enjoy resort-style living with our infinity pool, landscaped gardens, and exclusive clubhouse facilities.",
    },
  ],
};

const GallerySection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const totalSlides = galleryConfig.slides.length;

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % totalSlides);
  }, [currentSlide, totalSlides, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }, [currentSlide, totalSlides, goToSlide]);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, galleryConfig.autoplayInterval);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const currentSlideData = galleryConfig.slides[currentSlide];

  return (
    <section id="gallery" className="section-padding bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-sm font-body text-primary font-semibold tracking-widest uppercase mb-4">
            {galleryConfig.sectionTitle}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            {galleryConfig.sectionSubtitle}
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="grid lg:grid-cols-2 gap-0 lg:gap-8 rounded-2xl overflow-hidden shadow-strong bg-card">
            {/* Image Side */}
            <div className="relative h-64 sm:h-80 lg:h-[500px] overflow-hidden">
              {galleryConfig.slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    index === currentSlide
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-foreground/20 to-transparent lg:bg-gradient-to-t lg:from-foreground/30 lg:to-transparent" />
                </div>
              ))}

              {/* Image Overlay Content (Mobile) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:hidden">
                <span className="text-sm text-accent font-body font-semibold">
                  {currentSlideData.subtitle}
                </span>
                <h3 className="font-display text-2xl text-primary-foreground mt-1">
                  {currentSlideData.title}
                </h3>
              </div>
            </div>

            {/* Content Side */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              {galleryConfig.slides.map((slide, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    index === currentSlide
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4 absolute"
                  }`}
                  style={{ display: index === currentSlide ? "block" : "none" }}
                >
                  <span className="inline-block text-sm font-body text-primary font-semibold tracking-widest uppercase mb-4">
                    {slide.subtitle}
                  </span>
                  <h3 className="font-display text-3xl lg:text-4xl text-foreground mb-4">
                    {slide.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed mb-8">
                    {slide.description}
                  </p>

                  {/* Slide Counter */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-display text-3xl text-primary">
                      {String(currentSlide + 1).padStart(2, "0")}
                    </span>
                    <div className="w-16 h-px bg-border" />
                    <span>{String(totalSlides).padStart(2, "0")}</span>
                  </div>
                </div>
              ))}

              {/* Navigation */}
              <div className="flex items-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevSlide}
                  disabled={isAnimating}
                  className="rounded-full"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextSlide}
                  disabled={isAnimating}
                  className="rounded-full"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className="rounded-full ml-2"
                >
                  {isAutoPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </Button>
              </div>

              {/* Dot Indicators */}
              <div className="flex gap-2 mt-6">
                {galleryConfig.slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "w-8 bg-primary"
                        : "w-2 bg-border hover:bg-muted-foreground"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
