import { motion } from 'framer-motion';
import { Rocket, Github, Twitter, Mail, ExternalLink } from 'lucide-react';
import { Link } from '@inertiajs/react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    explore: [
      { name: 'Gallery', path: '/gallery' },
      { name: 'Today\'s Image', path: '/gallery' },
      { name: 'Archives', path: '/gallery' },
    ],
    account: [
      { name: 'My Favorites', path: '/favorites' },
      { name: 'Login', path: '/login' },
      { name: 'Register', path: '/register' },
    ],
    resources: [
      { name: 'About', path: '/about' },
      { name: 'NASA APOD', url: 'https://apod.nasa.gov' },
      { name: 'API Docs', url: 'https://api.nasa.gov' },
    ],
  };

  return (
    <footer className="relative border-t border-border/30">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-cosmic-deep to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-primary/10 border border-primary/30">
                <Rocket className="w-6 h-6 text-primary" />
              </div>
              <span className="font-display font-bold text-xl">
                Cosmic<span className="text-primary">Explorer</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Embark on a visual journey through the cosmos. Discover the universe's wonders, one image at a time.
            </p>
            <div className="flex items-center gap-3">
              {[Github, Twitter, Mail].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-lg glass-card hover:border-primary/30 transition-colors"
                >
                  <Icon className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Explore</h4>
            <ul className="space-y-3">
              {links.explore.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.path} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Account</h4>
            <ul className="space-y-3">
              {links.account.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.path} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.name}>
                  {'url' in link ? (
                    <a 
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                    >
                      {link.name}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link 
                      to={link.path} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Cosmic Explorer. Built with React & Tailwind CSS.
          </p>
          <p className="text-sm text-muted-foreground">
            Data powered by{' '}
            <a 
              href="https://api.nasa.gov" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              NASA Open APIs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
