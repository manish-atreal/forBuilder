import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block font-body text-primary text-sm uppercase tracking-widest mb-4">Get In Touch</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              LET'S BUILD <span className="text-gradient">TOGETHER</span>
            </h2>
            <p className="font-body text-muted-foreground mb-10 max-w-lg">
              Ready to start your next project? Contact us today for a free consultation and discover how we can bring your vision to life.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-body text-sm text-muted-foreground">Email</div>
                  <a href="mailto:info@buildpro.com" className="font-body text-foreground hover:text-primary transition-colors">
                    info@buildpro.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-body text-sm text-muted-foreground">Phone</div>
                  <a href="tel:+18005555555" className="font-body text-foreground hover:text-primary transition-colors">
                    +1 (800) 555-5555
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-body text-sm text-muted-foreground">Address</div>
                  <span className="font-body text-foreground">123 Construction Way, New York, NY 10001</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-2xl bg-card border border-border">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-sm text-muted-foreground mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block font-body text-sm text-muted-foreground mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div>
                <label className="block font-body text-sm text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block font-body text-sm text-muted-foreground mb-2">Project Type</label>
                <select className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:border-primary focus:outline-none transition-colors">
                  <option value="">Select a project type</option>
                  <option value="commercial">Commercial Construction</option>
                  <option value="residential">Residential Development</option>
                  <option value="renovation">Renovation & Remodeling</option>
                  <option value="infrastructure">Infrastructure</option>
                </select>
              </div>
              
              <div>
                <label className="block font-body text-sm text-muted-foreground mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              
              <Button variant="hero" className="w-full">
                Send Message
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
