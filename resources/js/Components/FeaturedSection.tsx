import { motion } from 'framer-motion';
import { Calendar, Eye, Heart, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

const FeaturedSection = () => {
  // Sample featured items (will be replaced with API data)
  const featuredItems = [
    {
      id: 1,
      title: "Pillars of Creation",
      date: "2024-12-15",
      description: "The Eagle Nebula's famous star-forming region captured by the James Webb Space Telescope.",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format",
      category: "Nebula"
    },
    {
      id: 2,
      title: "Andromeda Galaxy",
      date: "2024-12-10",
      description: "Our nearest spiral galaxy neighbor, located 2.5 million light-years away.",
      image: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=800&auto=format",
      category: "Galaxy"
    },
    {
      id: 3,
      title: "Saturn's Rings",
      date: "2024-12-05",
      description: "The magnificent ring system of Saturn, composed of ice and rock particles.",
      image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&auto=format",
      category: "Planet"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="featured" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-secondary/20 text-secondary border border-secondary/30 mb-4">
            Featured Discoveries
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Today's Cosmic Highlights
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Curated astronomical wonders from NASA's archives, updated daily with new discoveries.
          </p>
        </motion.div>

        {/* Featured Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredItems.map((item, index) => (
            <motion.article
              key={item.id}
              variants={itemVariants}
              transition={{ duration: 0.6 }}
              className="group relative rounded-2xl overflow-hidden glass-card hover:border-primary/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground">
                  {item.category}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(item.date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}</span>
                </div>
                
                <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                  {item.description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Button variant="glass" size="sm" className="flex-1 gap-2">
                    <Eye className="w-4 h-4" />
                    View Details
                  </Button>
                  <Button variant="outline" size="icon" className="shrink-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/gallery">
            <Button variant="star" size="lg" className="gap-2">
              View Full Gallery
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;
