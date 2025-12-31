import { motion } from 'framer-motion';
import { Telescope, Heart, UserCircle, Sparkles, Shield, Zap } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Telescope,
      title: "Daily Discoveries",
      description: "Fresh astronomical imagery delivered straight from NASA's archives every single day.",
      color: "primary"
    },
    {
      icon: Heart,
      title: "Personal Collections",
      description: "Save your favorite cosmic wonders and build your own curated gallery of the universe.",
      color: "secondary"
    },
    {
      icon: UserCircle,
      title: "Secure Accounts",
      description: "Create your personal account to sync favorites across all your devices seamlessly.",
      color: "accent"
    },
    {
      icon: Sparkles,
      title: "Rich Metadata",
      description: "Dive deep into the science behind each image with detailed explanations and context.",
      color: "primary"
    },
    {
      icon: Shield,
      title: "Private Notes",
      description: "Add personal observations and notes to your saved discoveries for future reference.",
      color: "secondary"
    },
    {
      icon: Zap,
      title: "Fast & Responsive",
      description: "Lightning-fast experience optimized for all devices, from mobile to desktop.",
      color: "accent"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/30';
      case 'secondary':
        return 'bg-secondary/10 text-secondary border-secondary/30';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/30';
      default:
        return 'bg-primary/10 text-primary border-primary/30';
    }
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 -translate-x-1/2 rounded-full bg-secondary/5 blur-3xl" />
      <div className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/30 mb-4">
            Why Cosmic Explorer
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Your Personal Universe
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to explore, collect, and learn about the wonders of space.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              transition={{ duration: 0.5 }}
              className="group p-6 rounded-2xl glass-card hover:border-primary/30 transition-all duration-300 hover:translate-y-[-4px]"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center border mb-5 ${getColorClasses(feature.color)} transition-transform duration-300 group-hover:scale-110`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
