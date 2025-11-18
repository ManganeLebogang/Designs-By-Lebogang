import { motion } from 'motion/react';
import {
  Palette,
  Layout,
  Smartphone,
  Globe,
  FileText,
  ImageIcon,
  Lightbulb,
  Users,
  Sparkles,
} from 'lucide-react';

const skills = [
  {
    icon: Layout,
    title: 'UI/UX Design',
    description: 'User research, wireframing, prototyping, and high-fidelity UI design',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Globe,
    title: 'Web & App Design',
    description: 'Responsive websites and intuitive mobile applications',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Logo design, visual identity systems, and brand guidelines',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: FileText,
    title: 'Business Strategy',
    description: 'Business plans, pitch decks, and strategic documentation',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: ImageIcon,
    title: 'Print Design',
    description: 'Menus, posters, flyers, and print collateral',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    icon: Smartphone,
    title: 'Social Media Graphics',
    description: 'Engaging visuals for social platforms and marketing',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Lightbulb,
    title: 'Creative Strategy',
    description: 'Conceptual thinking and innovative problem-solving',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Users,
    title: 'User Research',
    description: 'Understanding audiences to create meaningful experiences',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Sparkles,
    title: 'Visual Storytelling',
    description: 'Crafting narratives through compelling visual design',
    color: 'from-violet-500 to-purple-500',
  },
];

const certifications = [
  'Figma',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'CPUX-F (Foundation)',
  'CPUX-M (Management)',
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary uppercase tracking-wider">What I Do</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">Skills & Services</h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            A comprehensive suite of design and strategy services to bring your vision to life
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative overflow-hidden rounded-2xl bg-card p-8 border border-border/50 hover:border-primary/50 transition-all shadow-sm hover:shadow-xl"
            >
              {/* Gradient Background */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-2xl`} />
              
              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl mb-2 group-hover:text-primary transition-colors">
                  {skill.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl mb-8">Certifications & Tools</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all cursor-default"
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
