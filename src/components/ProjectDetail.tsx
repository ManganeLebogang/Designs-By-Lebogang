import { motion } from 'motion/react';
import { ArrowLeft, Calendar, User, Monitor, CheckCircle2, Target, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Project } from '../data/projects';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-8 gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Button>

            <div className="mb-6">
              <Badge className="mb-4">{project.category}</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">{project.title}</h1>
              <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl">
                {project.description}
              </p>
            </div>

            {/* Project Meta */}
            <div className="flex flex-wrap gap-6 text-foreground/70 mb-8">
              {project.timeline && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{project.timeline}</span>
                </div>
              )}
              {project.role && (
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  <span>{project.role}</span>
                </div>
              )}
              {project.platform && (
                <div className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-primary" />
                  <span>{project.platform}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Image */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl mb-6">Overview</h2>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                {project.overview}
              </p>
              {project.objective && (
                <div className="bg-card p-6 rounded-2xl border border-border/50">
                  <div className="flex items-start gap-3 mb-3">
                    <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <h3 className="text-xl">Objective</h3>
                  </div>
                  <p className="text-foreground/70 leading-relaxed">{project.objective}</p>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {project.designGoals && project.designGoals.length > 0 && (
                <div>
                  <h3 className="text-2xl mb-4">Design Goals</h3>
                  <ul className="space-y-3">
                    {project.designGoals.map((goal, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <span className="text-foreground/80">{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && project.challenges.length > 0 && (
                <div>
                  <h3 className="text-2xl mb-4">Challenges</h3>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <span className="text-foreground/80">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      {project.features && project.features.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl mb-8 text-center">Key Features</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="bg-card p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                      <p className="text-foreground/80 leading-relaxed">{feature}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* App Flow Section (for YieldMax CRM) */}
      {project.appFlow && (
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl mb-6 text-center">{project.appFlow.title}</h2>
              <p className="text-lg text-foreground/70 text-center max-w-3xl mx-auto mb-12">
                {project.appFlow.description}
              </p>

              {/* User Journey Scenarios */}
              {project.appFlow.scenarios && (
                <div className="mb-12">
                  <h3 className="text-2xl md:text-3xl mb-8 text-center">User Journey Scenarios</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    {project.appFlow.scenarios.map((scenario, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="bg-card p-6 md:p-8 rounded-2xl border border-border/50"
                      >
                        <h4 className="text-xl mb-4 text-primary">{scenario.title}</h4>
                        <ol className="space-y-3">
                          {scenario.steps.map((step, stepIndex) => (
                            <li key={stepIndex} className="flex items-start gap-3">
                              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary flex-shrink-0 text-sm">
                                {stepIndex + 1}
                              </span>
                              <span className="text-foreground/80 leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Design Principles */}
              {project.appFlow.designPrinciples && (
                <div>
                  <h3 className="text-2xl md:text-3xl mb-8 text-center">Design Principles</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.appFlow.designPrinciples.map((principle, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-xl border border-primary/20"
                      >
                        <p className="text-foreground/80 leading-relaxed">{principle}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Visual Identity */}
      {(project.colors || project.typography || project.style) && (
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl mb-8 text-center">Visual Identity</h2>
              <div className="bg-card p-8 md:p-12 rounded-3xl border border-border/50 space-y-8">
                {project.colors && (
                  <div>
                    <h3 className="text-xl mb-4">Color Palette</h3>
                    <div className="flex flex-wrap gap-4">
                      {project.colors.map((color, index) => (
                        <div key={index} className="flex flex-col items-center gap-2">
                          <div
                            className="w-20 h-20 rounded-xl shadow-lg border border-border/50"
                            style={{ backgroundColor: color }}
                          />
                          <span className="text-sm text-foreground/70 uppercase">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.typography && (
                  <div>
                    <h3 className="text-xl mb-2">Typography</h3>
                    <p className="text-lg text-foreground/70">{project.typography}</p>
                  </div>
                )}

                {project.style && (
                  <div>
                    <h3 className="text-xl mb-2">Design Style</h3>
                    <p className="text-lg text-foreground/70">{project.style}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Solution & Outcome */}
      {(project.solution || project.outcome) && (
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {project.solution && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-card p-8 rounded-2xl border border-border/50"
                >
                  <h3 className="text-2xl mb-4">Solution</h3>
                  <p className="text-lg text-foreground/70 leading-relaxed">{project.solution}</p>
                </motion.div>
              )}

              {project.outcome && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-2xl border border-primary/20"
                >
                  <h3 className="text-2xl mb-4">Outcome</h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">{project.outcome}</p>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables */}
      {project.deliverables && project.deliverables.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl mb-8 text-center">Deliverables</h2>
              <div className="flex flex-wrap justify-center gap-4">
                {project.deliverables.map((deliverable, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <Badge variant="secondary" className="px-6 py-3 text-base">
                      {deliverable}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">Interested in Working Together?</h2>
            <p className="text-lg text-foreground/70 mb-8">
              Let's create something amazing for your next project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
                onBack();
              }}>
                Get In Touch
              </Button>
              <Button size="lg" variant="outline" onClick={onBack}>
                View More Projects
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
