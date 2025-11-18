import { motion } from 'motion/react';
import { Award, Star, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';

const achievements = [
  {
    title: 'Certified UX Professional',
    description: 'CPUX-F (Foundation) & CPUX-M (Management) certified',
    icon: Award,
  },
  {
    title: 'Adobe Creative Suite Expert',
    description: 'Proficient in Photoshop, Illustrator, and full Adobe ecosystem',
    icon: CheckCircle2,
  },
  {
    title: 'Figma Design Master',
    description: 'Expert-level proficiency in modern design tools and prototyping',
    icon: Star,
  },
];

const testimonialPlaceholder = {
  quote: "Working with Lebogang was an absolute pleasure. Her attention to detail, creative vision, and ability to understand our brand made the entire process seamless. The final design exceeded all our expectations.",
  author: "Client Testimonial",
  role: "Project Stakeholder",
  rating: 5,
};

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary uppercase tracking-wider">Recognition</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">Achievements & Testimonials</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-card rounded-2xl p-8 text-center border border-border/50 hover:border-primary/50 transition-all shadow-sm hover:shadow-xl"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <achievement.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-2">{achievement.title}</h3>
              <p className="text-foreground/70">{achievement.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Professional Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-muted/30 rounded-3xl p-8 md:p-12 border border-border/50">
            <h3 className="text-2xl md:text-3xl text-center mb-8">Professional Certifications</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'CPUX-F', 'CPUX-M', 'UI/UX Design'].map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="flex items-center gap-2 bg-background rounded-lg p-4 border border-border/50"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{cert}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Testimonial Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12">What Clients Say</h3>
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 md:p-12 border border-primary/20">
            <div className="flex justify-center mb-6">
              {[...Array(testimonialPlaceholder.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-primary fill-primary" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl text-center text-foreground/80 leading-relaxed mb-8 italic">
              "{testimonialPlaceholder.quote}"
            </blockquote>
            <div className="text-center">
              <p className="text-lg">{testimonialPlaceholder.author}</p>
              <p className="text-foreground/70">{testimonialPlaceholder.role}</p>
            </div>
          </div>
          <p className="text-center text-foreground/60 mt-6 italic">
            More testimonials available upon request
          </p>
        </motion.div>

        {/* Key Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl md:text-3xl mb-8">Why Work With Me</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'User-Centered Approach',
              'Detail-Oriented',
              'Strategic Thinking',
              'Collaborative',
              'Deadline-Driven',
              'Innovative Solutions',
              'Clear Communication',
              'Passionate & Dedicated',
            ].map((trait, index) => (
              <motion.div
                key={trait}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Badge variant="secondary" className="px-4 py-2 text-sm">
                  {trait}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
