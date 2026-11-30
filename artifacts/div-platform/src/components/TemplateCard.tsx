import { Template } from "@/data/templates";
import { Code, ArrowRight } from "lucide-react";

export function TemplateCard({ 
  template, 
  onClick 
}: { 
  template: Template; 
  onClick: () => void 
}) {
  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer rounded-xl border border-border bg-card overflow-hidden transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
      data-testid={`card-template-${template.id}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img 
          src={template.previewImage} 
          alt={template.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <span className="text-white text-sm font-medium flex items-center gap-1">
            <Code className="w-4 h-4" /> View Source
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="text-xs font-semibold px-2.5 py-1 bg-background/90 text-foreground backdrop-blur-md rounded-md border border-border shadow-sm">
            {template.category}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-heading font-bold text-lg text-card-foreground group-hover:text-primary transition-colors">
            {template.name}
          </h3>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {template.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {template.features.slice(0, 2).map(feature => (
            <span key={feature} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-secondary text-secondary-foreground rounded-sm">
              {feature}
            </span>
          ))}
          {template.features.length > 2 && (
            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-secondary text-secondary-foreground rounded-sm">
              +{template.features.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
