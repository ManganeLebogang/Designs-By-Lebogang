import { motion } from 'motion/react';
import { Eye, Target, Lightbulb, Zap } from 'lucide-react';

const visionPoints = [
  {
    icon: Eye,
    title: 'Aesthetic Elegance',
    description: 'Every pixel serves a purpose. Beautiful design that captivates and engages.',
  },
  {
    icon: Target,
    title: 'Functional Usability',
    description: 'Intuitive interfaces that users understand instinctively and navigate effortlessly.',
  },
  {
    icon: Lightbulb,
    title: 'Human-Centered',
    description: 'Technology should feel natural, not intimidating. Design that puts people first.',
  },
  {
    icon: Zap,
    title: 'Emotional Connection',
    description: 'Creating experiences that resonate on a deeper level and leave lasting impressions.',
  },
];

export function Vision() {
  return (
    <section id="vision" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary uppercase tracking-wider">My Philosophy</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">Vision & Mission</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border/50">
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                <Eye className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-3xl md:text-4xl mb-4">My Vision</h3>
              <p className="text-xl text-foreground/80 leading-relaxed">
                I envision a world where design seamlessly blends aesthetic elegance with functional usability—where 
                technology feels intuitive, accessible, and human. My goal is to create digital experiences that don't 
                just look beautiful, but feel meaningful and empower users to achieve their goals effortlessly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-12 shadow-xl text-primary-foreground">
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-4">
                <Target className="w-10 h-10" />
              </div>
              <h3 className="text-3xl md:text-4xl mb-4">My Mission</h3>
              <p className="text-xl leading-relaxed opacity-95">
                To humanize technology by creating accessible, emotionally engaging, and beautifully crafted experiences 
                that bridge the gap between users and the digital world. Every project I undertake is an opportunity to 
                solve real problems, tell compelling stories, and make a positive impact through thoughtful design.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Vision Points */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12">What Drives My Work</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visionPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card rounded-2xl p-6 text-center border border-border/50 hover:border-primary/50 transition-all shadow-sm hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-4">
                  <point.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl mb-3">{point.title}</h4>
                <p className="text-foreground/70 leading-relaxed">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl md:text-3xl italic text-foreground/70 max-w-3xl mx-auto">
            "Great design is invisible—it solves problems so elegantly that users don't even notice it's there."
          </blockquote>
          <p className="text-primary mt-4">— Lebogang Mangane</p>
        </motion.div>
      </div>
    </section>
  );
}
