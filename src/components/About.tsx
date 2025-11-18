import { motion } from 'motion/react';
import { Heart, Sparkles, Target, Shield } from 'lucide-react';
import personalPhoto from 'figma:asset/9f3ed208e51f52a8a03320d83c4726a253667a4a.png';

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Building trust through honest and transparent design decisions',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'Pushing boundaries to create fresh, forward-thinking solutions',
  },
  {
    icon: Heart,
    title: 'Empathy',
    description: 'Understanding users deeply to craft meaningful experiences',
  },
  {
    icon: Target,
    title: 'Purpose',
    description: 'Every design decision serves a clear, intentional goal',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary uppercase tracking-wider">Get to Know Me</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">About Lebogang</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={personalPhoto}
                alt="Lebogang Mangane"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                I'm Lebogang Mangane, a multidisciplinary UI/UX designer, business student, and creative strategist 
                who believes that great design is more than aesthetics—it's about solving problems, telling stories, 
                and creating experiences that resonate.
              </p>
              <p>
                As a single mother and proud Capricorn, I bring discipline, ambition, and heart to every project. 
                My journey has taught me resilience and the power of perspective—qualities that inform my approach 
                to design and life.
              </p>
              <p>
                I specialize in blending aesthetic elegance with functional usability, creating digital experiences 
                that don't just look beautiful but feel intuitive and meaningful. Whether it's crafting a seamless 
                app interface, building a brand identity from scratch, or developing strategic business plans, 
                I approach each project with empathy, innovation, and purpose.
              </p>
              <p>
                My work is driven by a simple belief: technology should feel human. I'm here to bridge that gap—one 
                thoughtful design at a time.
              </p>
            </div>

            <div className="pt-6">
              <p className="text-primary italic">
                "Designing with purpose, leading with integrity, creating with heart."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12">Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all shadow-sm hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl mb-2">{value.title}</h4>
                <p className="text-foreground/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}