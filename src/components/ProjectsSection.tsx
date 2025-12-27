import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Skyline Tower",
    category: "Commercial",
    location: "New York, NY",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Marina Bay Residences",
    category: "Residential",
    location: "Miami, FL",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    title: "Tech Hub Campus",
    category: "Commercial",
    location: "San Francisco, CA",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    title: "Greenwood Estates",
    category: "Residential",
    location: "Seattle, WA",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <span className="inline-block font-body text-primary text-sm uppercase tracking-widest mb-4">Portfolio</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl">
              FEATURED <span className="text-gradient">PROJECTS</span>
            </h2>
          </div>
          <p className="font-body text-muted-foreground max-w-md">
            Explore our showcase of landmark developments that define excellence in construction.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block font-body text-primary text-sm uppercase tracking-widest mb-2">{project.category}</span>
                  <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">{project.title}</h3>
                  <p className="font-body text-muted-foreground">{project.location}</p>
                </div>
                
                {/* Arrow */}
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
