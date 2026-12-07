import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { type Specialization } from "@/data/developers";
import { useDevelopers } from "@/hooks/useCatalog";
import { DeveloperCard } from "@/components/DeveloperCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

const categories: ('All' | Specialization)[] = ['All', 'Dashboards', 'Portfolios', 'E-commerce', 'Restaurants', 'Hotels'];

export default function DevelopersPage() {
  const { developers } = useDevelopers();
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialQuery = searchParams.get('q') || '';

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<'All' | Specialization>('All');

  // Sync search state if URL changes directly
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q !== null) setSearch(q);
  }, [location]);

  const filteredDevelopers = useMemo(() => {
    return developers.filter(dev => {
      const normalizedSearch = search.trim().toLocaleLowerCase();
      const searchableText = [
        dev.name,
        dev.title,
        dev.specialization,
        dev.bio,
        ...((dev as typeof dev & { skills?: string[] }).skills ?? []),
      ].join(" ").toLocaleLowerCase();
      const matchesSearch = normalizedSearch === "" || searchableText.includes(normalizedSearch);
      
      const matchesCategory = selectedCategory === 'All' || dev.specialization === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-12 md:pt-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">Find your expert.</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Browse our curated network of top-tier independent developers ready to bring your vision to life.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-12 items-start md:items-center justify-between bg-card p-4 md:p-6 rounded-2xl border border-border shadow-sm">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search by name or skill..." 
                className="pl-10 bg-background"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat 
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[400px]">
            <AnimatePresence mode="popLayout">
              {filteredDevelopers.length > 0 ? (
                filteredDevelopers.map((dev) => (
                  <motion.div
                    key={dev.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <DeveloperCard developer={dev} />
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="col-span-full py-20 text-center"
                >
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-2">No developers found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
