import { motion } from 'motion/react';
import { Heart, Mail, Linkedin, Github, Instagram } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Vision', href: '#vision' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Mail, href: 'mailto:lebogang@example.com', label: 'Email' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/lebogang-mangane', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/lebogang-mangane', label: 'GitHub' },
    { icon: Instagram, href: 'https://instagram.com/lebogang.designs', label: 'Instagram' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-3xl tracking-tight text-background hover:text-primary transition-colors"
            >
              LM
            </motion.button>
            <p className="text-background/70 leading-relaxed">
              Multidisciplinary UI/UX designer, brand strategist, and creative innovator. 
              Designing with purpose, leading with integrity, creating with heart.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl mb-4">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <p className="text-background/70 mt-6 leading-relaxed">
              Available for freelance projects and collaborations.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-background/70">
            <p className="flex items-center gap-2">
              © {currentYear} Lebogang Mangane. All rights reserved. Made with
              <Heart className="w-4 h-4 text-primary fill-primary" />
            </p>
            <p className="text-sm">
              Designed & Developed by Lebogang Mangane
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
