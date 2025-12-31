import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, Heart, Eye, Search, Filter, Loader2, X, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import StarField from '@/components/StarField';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface APODItem {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: string;
  copyright?: string;
}

const Gallery = () => {
  const [images, setImages] = useState<APODItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<APODItem | null>(null);
  const [searchDate, setSearchDate] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('cosmicFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch APOD data
  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      try {
        // Using NASA APOD demo key for demonstration
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 11);
        
        const response = await fetch(
          `https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&start_date=${startDate.toISOString().split('T')[0]}&end_date=${endDate.toISOString().split('T')[0]}`
        );
        
        if (!response.ok) throw new Error('Failed to fetch');
        
        const data = await response.json();
        setImages(data.reverse());
      } catch (error) {
        console.error('Error fetching APOD:', error);
        toast.error('Failed to load images. Using demo data.');
        // Fallback demo data
        setImages([
          {
            date: '2024-12-29',
            title: 'Pillars of Creation',
            explanation: 'The Eagle Nebula\'s famous star-forming region captured by the James Webb Space Telescope, showing intricate details of cosmic gas and dust.',
            url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format',
            media_type: 'image',
          },
          {
            date: '2024-12-28',
            title: 'Andromeda Galaxy',
            explanation: 'Our nearest spiral galaxy neighbor, located approximately 2.5 million light-years from Earth.',
            url: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=800&auto=format',
            media_type: 'image',
          },
          {
            date: '2024-12-27',
            title: 'Saturn\'s Rings',
            explanation: 'The magnificent ring system of Saturn, composed primarily of ice particles and rocky debris.',
            url: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&auto=format',
            media_type: 'image',
          },
          {
            date: '2024-12-26',
            title: 'Orion Nebula',
            explanation: 'A diffuse nebula situated in the Milky Way, south of Orion\'s Belt in the constellation of Orion.',
            url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&auto=format',
            media_type: 'image',
          },
          {
            date: '2024-12-25',
            title: 'Milky Way Core',
            explanation: 'The central region of our galaxy, containing billions of stars and a supermassive black hole.',
            url: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&auto=format',
            media_type: 'image',
          },
          {
            date: '2024-12-24',
            title: 'Aurora Borealis',
            explanation: 'The Northern Lights dancing across the Arctic sky, created by solar particles interacting with Earth\'s atmosphere.',
            url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&auto=format',
            media_type: 'image',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('cosmicFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (date: string) => {
    setFavorites(prev => 
      prev.includes(date) 
        ? prev.filter(d => d !== date)
        : [...prev, date]
    );
    toast.success(favorites.includes(date) ? 'Removed from favorites' : 'Added to favorites');
  };

  const isFavorite = (date: string) => favorites.includes(date);

  const filteredImages = searchDate 
    ? images.filter(img => img.date.includes(searchDate))
    : images;

  return (
    <>
      <Helmet>
        <title>Gallery - Cosmic Explorer</title>
        <meta name="description" content="Browse stunning astronomical imagery from NASA's Astronomy Picture of the Day archive." />
      </Helmet>

      <div className="min-h-screen cosmic-bg">
        <StarField />
        <Navbar />
        
        <main className="relative z-10 pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
                Cosmic Gallery
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore NASA's Astronomy Picture of the Day archive. Click any image to learn more.
              </p>
            </motion.div>

            {/* Search/Filter Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 mb-8 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by date (YYYY-MM)..."
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="pl-10 bg-card border-border"
                />
              </div>
              {searchDate && (
                <Button variant="ghost" size="icon" onClick={() => setSearchDate('')}>
                  <X className="w-4 h-4" />
                </Button>
              )}
            </motion.div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            )}

            {/* Image Grid */}
            {!loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredImages.map((item, index) => (
                  <motion.article
                    key={item.date}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative rounded-2xl overflow-hidden glass-card hover:border-primary/30 transition-all duration-500 cursor-pointer"
                    onClick={() => setSelectedImage(item)}
                  >
                    {/* Image */}
                    <div className="aspect-[4/3] overflow-hidden">
                      {item.media_type === 'image' ? (
                        <img
                          src={item.url}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted">
                          <span className="text-muted-foreground">Video</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.date);
                      }}
                      className="absolute top-4 right-4 p-2 rounded-full glass-card hover:bg-primary/20 transition-colors"
                    >
                      <Heart 
                        className={`w-5 h-5 transition-colors ${
                          isFavorite(item.date) 
                            ? 'fill-primary text-primary' 
                            : 'text-foreground'
                        }`} 
                      />
                    </button>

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
                      
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}

            {!loading && filteredImages.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No images found for this date.</p>
              </div>
            )}
          </div>
        </main>

        {/* Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cosmic-deep/95 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative max-w-4xl w-full max-h-[90vh] overflow-auto glass-card rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full glass-card hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Image */}
                <div className="aspect-video">
                  {selectedImage.media_type === 'image' ? (
                    <img
                      src={selectedImage.hdurl || selectedImage.url}
                      alt={selectedImage.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <iframe
                      src={selectedImage.url}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  )}
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedImage.date).toLocaleDateString('en-US', { 
                        weekday: 'long',
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}</span>
                    </div>
                    <Button
                      variant={isFavorite(selectedImage.date) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleFavorite(selectedImage.date)}
                      className="gap-2"
                    >
                      <Heart className={`w-4 h-4 ${isFavorite(selectedImage.date) ? 'fill-current' : ''}`} />
                      {isFavorite(selectedImage.date) ? 'Saved' : 'Save'}
                    </Button>
                  </div>

                  <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                    {selectedImage.title}
                  </h2>

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {selectedImage.explanation}
                  </p>

                  {selectedImage.copyright && (
                    <p className="text-sm text-muted-foreground">
                      © {selectedImage.copyright}
                    </p>
                  )}

                  {selectedImage.hdurl && (
                    <a
                      href={selectedImage.hdurl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline mt-4"
                    >
                      View HD Image
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </>
  );
};

export default Gallery;
