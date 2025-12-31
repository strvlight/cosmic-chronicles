import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Heart, Trash2, Edit3, Save, X, Calendar, MessageSquare, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import StarField from '@/components/StarField';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Link } from '@inertiajs/react';

interface FavoriteItem {
  date: string;
  title: string;
  url: string;
  note: string;
}

const Favorites = () => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNote, setEditNote] = useState('');

  // Load favorites from localStorage and fetch their details
  useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true);
      const savedDates = localStorage.getItem('cosmicFavorites');
      const savedNotes = localStorage.getItem('cosmicNotes');
      
      if (!savedDates) {
        setLoading(false);
        return;
      }

      const dates: string[] = JSON.parse(savedDates);
      const notes: Record<string, string> = savedNotes ? JSON.parse(savedNotes) : {};

      // Fetch details for each favorite (with fallback data)
      const favoriteItems: FavoriteItem[] = dates.map(date => ({
        date,
        title: `Cosmic Discovery - ${date}`,
        url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format',
        note: notes[date] || ''
      }));

      // Try to fetch real data for recent dates
      try {
        for (let i = 0; i < Math.min(dates.length, 5); i++) {
          const response = await fetch(
            `https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=${dates[i]}`
          );
          if (response.ok) {
            const data = await response.json();
            const idx = favoriteItems.findIndex(f => f.date === dates[i]);
            if (idx !== -1) {
              favoriteItems[idx].title = data.title;
              favoriteItems[idx].url = data.url;
            }
          }
        }
      } catch (error) {
        console.log('Using cached/fallback data');
      }

      setFavorites(favoriteItems);
      setLoading(false);
    };

    loadFavorites();
  }, []);

  const removeFavorite = (date: string) => {
    const savedDates = localStorage.getItem('cosmicFavorites');
    if (savedDates) {
      const dates: string[] = JSON.parse(savedDates);
      const newDates = dates.filter(d => d !== date);
      localStorage.setItem('cosmicFavorites', JSON.stringify(newDates));
    }
    
    setFavorites(prev => prev.filter(f => f.date !== date));
    toast.success('Removed from favorites');
  };

  const startEditing = (item: FavoriteItem) => {
    setEditingId(item.date);
    setEditNote(item.note);
  };

  const saveNote = (date: string) => {
    const savedNotes = localStorage.getItem('cosmicNotes');
    const notes: Record<string, string> = savedNotes ? JSON.parse(savedNotes) : {};
    notes[date] = editNote;
    localStorage.setItem('cosmicNotes', JSON.stringify(notes));

    setFavorites(prev => prev.map(f => 
      f.date === date ? { ...f, note: editNote } : f
    ));
    setEditingId(null);
    toast.success('Note saved');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditNote('');
  };

  return (
    <>
      <Helmet>
        <title>My Favorites - Cosmic Explorer</title>
        <meta name="description" content="Your personal collection of favorite cosmic discoveries." />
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-6">
                <Heart className="w-4 h-4 text-primary fill-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  Your Personal Collection
                </span>
              </div>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
                My Favorites
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Your curated collection of cosmic wonders. Add personal notes to remember why each discovery amazed you.
              </p>
            </motion.div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            )}

            {/* Empty State */}
            {!loading && favorites.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center py-20"
              >
                <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                  No favorites yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  Start exploring the gallery and save your favorite cosmic discoveries!
                </p>
                <Link href="/gallery">
                  <Button variant="hero">
                    Explore Gallery
                  </Button>
                </Link>
              </motion.div>
            )}

            {/* Favorites Grid */}
            {!loading && favorites.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
              >
                <AnimatePresence mode="popLayout">
                  {favorites.map((item, index) => (
                    <motion.article
                      key={item.date}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="glass-card rounded-2xl overflow-hidden"
                    >
                      {/* Image */}
                      <div className="aspect-video relative">
                        <img
                          src={item.url}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(item.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => startEditing(item)}
                              className="h-8 w-8"
                            >
                              <Edit3 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFavorite(item.date)}
                              className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <h3 className="font-display font-bold text-lg text-foreground mb-3">
                          {item.title}
                        </h3>

                        {/* Note Section */}
                        {editingId === item.date ? (
                          <div className="space-y-3">
                            <Textarea
                              value={editNote}
                              onChange={(e) => setEditNote(e.target.value)}
                              placeholder="Add your personal observations..."
                              className="bg-muted border-border min-h-[100px]"
                            />
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                onClick={() => saveNote(item.date)}
                                className="gap-2"
                              >
                                <Save className="w-4 h-4" />
                                Save
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={cancelEdit}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {item.note ? (
                              <div className="p-3 rounded-lg bg-muted/50 border border-border/50">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                                  <MessageSquare className="w-3 h-3" />
                                  <span>Your note</span>
                                </div>
                                <p className="text-sm text-foreground">{item.note}</p>
                              </div>
                            ) : (
                              <button
                                onClick={() => startEditing(item)}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                              >
                                + Add a personal note
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Favorites;
