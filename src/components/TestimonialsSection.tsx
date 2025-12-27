import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael Chen",
    role: "CEO, Chen Development Group",
    content: "BuildPro transformed our vision into reality. Their attention to detail and commitment to quality exceeded our expectations on every project.",
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: "Director, Urban Living Properties",
    content: "Working with BuildPro has been a game-changer for our residential developments. Professional, reliable, and always on schedule.",
    rating: 5,
  },
  {
    name: "David Rodriguez",
    role: "Founder, Rodriguez Architects",
    content: "The best construction partner we've ever worked with. Their expertise in complex builds is unmatched in the industry.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-body text-primary text-sm uppercase tracking-widest mb-4">Testimonials</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
            CLIENT <span className="text-gradient">SUCCESS</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Hear from the developers and builders who trust us with their most ambitious projects.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/30 mb-6 group-hover:text-primary/50 transition-colors duration-300" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Content */}
              <p className="font-body text-foreground mb-8 leading-relaxed">"{testimonial.content}"</p>
              
              {/* Author */}
              <div className="pt-6 border-t border-border">
                <div className="font-display text-lg text-foreground">{testimonial.name}</div>
                <div className="font-body text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
