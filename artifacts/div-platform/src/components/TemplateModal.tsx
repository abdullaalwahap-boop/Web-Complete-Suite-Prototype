import { Template } from "@/data/templates";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Check, Copy, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function TemplateModal({ 
  template, 
  isOpen, 
  onClose 
}: { 
  template: Template | null; 
  isOpen: boolean; 
  onClose: () => void 
}) {
  const [copied, setCopied] = useState(false);

  if (!template) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(template.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-card border-border/50 shadow-2xl gap-0 max-h-[90vh]">
        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Left Side: Visuals & Info */}
          <div className="md:w-5/12 bg-muted/30 border-r border-border/50 flex flex-col">
            <div className="relative h-48 md:h-64 shrink-0">
              <img 
                src={template.previewImage} 
                alt={template.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
            
            <div className="p-6 flex-grow overflow-y-auto">
              <span className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded-md border border-primary/20 mb-4 inline-block">
                {template.category}
              </span>
              <DialogHeader className="p-0 mb-4 text-left">
                <DialogTitle className="text-2xl font-heading mb-2">{template.name}</DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {template.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-6">
                <h4 className="font-semibold text-sm uppercase tracking-wider text-foreground">Features</h4>
                <ul className="space-y-2">
                  {template.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side: Code */}
          <div className="md:w-7/12 bg-[#0d0d12] flex flex-col min-h-[300px] max-h-full">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                <span className="ml-2 text-xs font-mono text-white/50">component.tsx</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleCopy}
                className="h-8 text-white/70 hover:text-white hover:bg-white/10"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-400" /> : <Copy className="w-4 h-4 mr-2" />}
                {copied ? 'Copied!' : 'Copy Code'}
              </Button>
            </div>
            <div className="flex-grow overflow-auto p-4 custom-scrollbar">
              <pre className="text-sm font-mono leading-relaxed text-blue-300">
                <code className="text-blue-300" dangerouslySetInnerHTML={{
                  // Very basic syntax highlighting simulation
                  __html: template.codeSnippet
                    .replace(/import|export|function|const|let|var|return/g, '<span class="text-purple-400">$&</span>')
                    .replace(/className=|key=|onClick=|src=|alt=/g, '<span class="text-emerald-300">$&</span>')
                    .replace(/"(.*?)"/g, '<span class="text-amber-300">"$&"</span>')
                    .replace(/<([A-Z][a-zA-Z]*)/g, '<<span class="text-blue-400">$1</span>')
                    .replace(/<\/([A-Z][a-zA-Z]*)/g, '</<span class="text-blue-400">$1</span>')
                }} />
              </pre>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
