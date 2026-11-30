import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/developers", label: "Developers" },
    { href: "/templates", label: "Templates" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/85 backdrop-blur-xl">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group" data-testid="nav-logo">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Div logo" className="h-8 w-auto group-hover:opacity-80 transition-opacity" />
            <span className="font-heading font-bold text-xl tracking-tight">Div<span className="text-primary">.</span></span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              data-testid={`nav-link-${link.href === "/" ? "home" : link.href.slice(1)}`}
              className={`text-sm font-medium transition-colors hover:text-primary relative after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 ${
                location === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button asChild variant="outline" className="border-primary/20 hover:border-primary/50 hover:bg-primary/10" data-testid="nav-login">
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild data-testid="nav-cta" className="gap-1">
            <Link href="/developers">Find a developer <ArrowUpRight className="w-4 h-4" /></Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          data-testid="button-mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl absolute top-16 left-0 w-full p-4 flex flex-col gap-2 shadow-xl">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              data-testid={`nav-mobile-${link.href === "/" ? "home" : link.href.slice(1)}`}
              className={`text-lg font-medium p-2 rounded-md ${
                location === link.href ? "bg-primary/10 text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-border/40">
          <Button asChild variant="outline" className="w-full" data-testid="nav-mobile-login">
              <Link href="/login" onClick={() => setIsOpen(false)}>Log In</Link>
            </Button>
            <Button asChild className="w-full">
              <Link href="/developers" onClick={() => setIsOpen(false)}>Find talent</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
