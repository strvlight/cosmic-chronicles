import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Rocket, Database, Code2, Palette, ExternalLink, Github, Heart } from 'lucide-react';
import Navbar from '@/components/Navbar';
import StarField from '@/components/StarField';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const About = () => {
  const techStack = [
    {
      icon: Code2,
      name: 'React + TypeScript',
      description: 'Modern frontend framework with type safety for reliable, maintainable code.'
    },
    {
      icon: Palette,
      name: 'Tailwind CSS',
      description: 'Utility-first CSS framework for rapid UI development with consistent styling.'
    },
    {
      icon: Rocket,
      name: 'Framer Motion',
      description: 'Production-ready animations that bring the interface to life.'
    },
    {
      icon: Database,
      name: 'NASA APOD API',
      description: 'Official NASA API providing daily astronomical imagery and data.'
    },
  ];

  return (
    <>
      <Helmet>
        <title>About - Cosmic Explorer</title>
        <meta name="description" content="Learn about Cosmic Explorer, a modern web application that brings the wonders of space to your screen." />
      </Helmet>

      <div className="min-h-screen cosmic-bg">
        <StarField />
        <Navbar />
        
        <main className="relative z-10 pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-secondary/20 text-secondary border border-secondary/30 mb-6">
                IT110 Final Project
              </span>
              <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground mb-6">
                About Cosmic Explorer
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                A dynamic, narrative-driven web application that transforms NASA's astronomical data 
                into an immersive visual journey through the cosmos. Built with modern technologies 
                and a focus on user experience.
              </p>
            </motion.div>

            {/* Mission Section */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <div className="glass-card rounded-3xl p-8 md:p-12 max-w-4xl mx-auto text-center">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                  Our Mission
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
                  To make the wonders of space accessible and engaging for everyone. 
                  We believe that exploring the cosmos should be a beautiful, intuitive experience 
                  that inspires curiosity and wonder about our universe.
                </p>
              </div>
            </motion.section>

            {/* Tech Stack */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                  Built With Modern Technology
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Leveraging the latest web technologies for optimal performance and user experience.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                        <tech.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                          {tech.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {tech.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Features Overview */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                  Key Features
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {[
                  {
                    title: 'API Integration',
                    description: 'Real-time data fetching from NASA\'s APOD API with caching and error handling.'
                  },
                  {
                    title: 'CRUD Operations',
                    description: 'Create, read, update, and delete favorites with personal notes and observations.'
                  },
                  {
                    title: 'User Authentication',
                    description: 'Secure registration and login system with protected routes.'
                  },
                  {
                    title: 'Responsive Design',
                    description: 'Beautiful experience across all devices, from mobile to desktop.'
                  },
                  {
                    title: 'Smooth Animations',
                    description: 'Framer Motion powered transitions and micro-interactions.'
                  },
                  {
                    title: 'Modern Aesthetic',
                    description: 'Cosmic-themed design with glass morphism and gradient effects.'
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center p-6"
                  >
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Resources */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-card rounded-3xl p-8 md:p-12 max-w-3xl mx-auto text-center">
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-6">
                  Resources & Credits
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a 
                    href="https://api.nasa.gov" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="glass" className="gap-2">
                      NASA API
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </a>
                  <a 
                    href="https://apod.nasa.gov" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="glass" className="gap-2">
                      APOD Website
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </a>
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="glass" className="gap-2">
                      <Github className="w-4 h-4" />
                      Source Code
                    </Button>
                  </a>
                </div>
              </div>
            </motion.section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;
