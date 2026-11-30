import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background mt-24">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group w-fit mb-4">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Div logo" className="h-8 w-auto" />
              <span className="font-heading font-bold text-xl tracking-tight">Div</span>
            </Link>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed mb-6">
              Div brings people and businesses together with independent web developers — and shares free templates to help more people build.
            </p>
            <Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all" data-testid="footer-how-it-works">See how Div works <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/developers" data-testid="footer-developers" className="hover:text-primary transition-colors">Browse Developers</Link></li>
              <li><Link href="/templates" data-testid="footer-templates" className="hover:text-primary transition-colors">Free Templates</Link></li>
              <li><Link href="/how-it-works" data-testid="footer-how" className="hover:text-primary transition-colors">How it works</Link></li>
              <li><Link href="/about" data-testid="footer-about" className="hover:text-primary transition-colors">Our Manifesto</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" data-testid="footer-about-div" className="hover:text-primary transition-colors">About Div</Link></li>
              <li><Link href="/login" data-testid="footer-login" className="hover:text-primary transition-colors">Log in</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Div. Made for the open web.
          </p>
          <div className="text-xs text-muted-foreground flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Human-led, community-minded
          </div>
        </div>
      </div>
    </footer>
  );
}
