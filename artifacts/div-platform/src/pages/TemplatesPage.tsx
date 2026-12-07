import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useTemplates } from "@/hooks/useCatalog";
import { TemplateCard } from "@/components/TemplateCard";
import { TemplateModal } from "@/components/TemplateModal";
import { useState } from "react";
import { motion } from "framer-motion";

const categories = ['All', 'Dashboards', 'Portfolio', 'E-commerce', 'Restaurant', 'Hotel', 'SaaS Landing'];

export default function TemplatesPage() {
  const { templates } = useTemplates();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const filteredTemplates = selectedCategory === 'All' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-12 md:pt-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">Free component templates.</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              High-quality, production-ready React components to jumpstart your next web project. Open source and free to use.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-border/40">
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px]">
            {filteredTemplates.map((tpl, i) => (
              <motion.div
                key={tpl.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <TemplateCard template={tpl} onClick={() => setSelectedTemplate(tpl as any)} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <TemplateModal 
        template={selectedTemplate} 
        isOpen={!!selectedTemplate} 
        onClose={() => setSelectedTemplate(null)} 
      />
    </div>
  );
}
