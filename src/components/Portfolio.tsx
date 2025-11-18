import { motion } from 'motion/react';
import { ExternalLink, Camera } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { projects } from '../data/projects';

interface PortfolioProps {
  onProjectClick: (projectId: string) => void;
}

export function Portfolio({ onProjectClick }: PortfolioProps) {
  // Featured project is the first one
  const featuredProject = projects[0];
  // Other projects are the rest
  const otherProjects = projects.slice(1);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary uppercase tracking-wider">My Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">Portfolio</h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            A showcase of design projects that blend creativity with purpose
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="bg-card rounded-3xl overflow-hidden shadow-2xl border border-border/50 hover:border-primary/50 transition-all cursor-pointer group"
            onClick={() => onProjectClick(featuredProject.id)}
          >
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Image */}
              <div className="relative h-96 lg:h-auto overflow-hidden">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-6 left-6">
                  <Badge className="bg-primary/90 backdrop-blur-sm text-primary-foreground">
                    Featured Project
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button size="lg" className="gap-2">
                    <ExternalLink className="w-5 h-5" />
                    View Project
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Camera className="w-5 h-5 text-primary" />
                    <span className="text-primary">{featuredProject.type}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl mb-4">{featuredProject.title}</h3>
                  {featuredProject.timeline && featuredProject.role && featuredProject.platform && (
                    <div className="flex flex-wrap gap-4 text-sm text-foreground/70 mb-4">
                      <span>Timeline: {featuredProject.timeline}</span>
                      <span>•</span>
                      <span>Role: {featuredProject.role}</span>
                      <span>•</span>
                      <span>Platform: {featuredProject.platform}</span>
                    </div>
                  )}
                </div>

                <p className="text-foreground/80 leading-relaxed">{featuredProject.overview}</p>

                {featuredProject.objective && (
                  <div>
                    <h4 className="text-lg mb-2">Objective</h4>
                    <p className="text-foreground/70">{featuredProject.objective}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-4">
                  {featuredProject.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Button 
                  className="w-full sm:w-auto gap-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    onProjectClick(featuredProject.id);
                  }}
                >
                  View Full Project
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12">More Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                onClick={() => onProjectClick(project.id)}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border/50 hover:border-primary/50 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <Button variant="secondary" size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="text-sm">{project.category}</span>
                  </div>
                  <h4 className="text-xl">{project.title}</h4>
                  <p className="text-foreground/70">{project.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}