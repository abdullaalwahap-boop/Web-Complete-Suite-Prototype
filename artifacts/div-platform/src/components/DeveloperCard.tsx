import { useState } from "react";
import { Developer } from "@/data/developers";
import { Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactDialog } from "@/components/ContactDialog";

export function DeveloperCard({ developer }: { developer: Developer }) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <div className="group relative rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-primary/5 overflow-hidden flex flex-col h-full">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
        
        <div className="flex items-start justify-between mb-4">
          <div className="flex gap-4 items-center">
            <div className="relative">
              <img 
                src={developer.photo} 
                alt={developer.name} 
                className="w-16 h-16 rounded-xl object-cover border border-border"
              />
              {developer.available ? (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-card rounded-full" title="Available"></span>
              ) : (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-muted-foreground border-2 border-card rounded-full" title="Busy"></span>
              )}
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-card-foreground">{developer.name}</h3>
              <p className="text-sm text-muted-foreground">{developer.title}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded-md border border-primary/20">
            {developer.specialization}
          </span>
          <div className="flex items-center gap-1 text-sm text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{developer.rating}</span>
            <span className="text-muted-foreground">({developer.reviewCount})</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6 flex-grow">
          {developer.bio}
        </p>

        <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
          <div className="text-sm">
            <span className="text-muted-foreground block text-xs mb-0.5">Project range</span>
            <span className="font-semibold text-foreground">{developer.pricePerProject}</span>
          </div>
          <Button 
            onClick={() => setDialogOpen(true)}
            className="gap-2 rounded-full"
            data-testid={`btn-contact-${developer.id}`}
          >
            <MessageCircle className="w-4 h-4" />
            Contact
          </Button>
        </div>
      </div>

      <ContactDialog
        developer={developer}
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
}
