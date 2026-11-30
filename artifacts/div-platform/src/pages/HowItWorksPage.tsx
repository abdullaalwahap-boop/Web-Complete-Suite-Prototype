import { Link } from "wouter";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, MessageCircle, Search, Sprout } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .6, ease: [0.22, 1, 0.36, 1] } },
};
const paths = [
  {
    number: "01",
    label: "For clients",
    title: "Bring a project. Find your person.",
    text: "Browse real developer profiles by specialty. See the kind of projects they focus on, their availability, and project range — then start a direct conversation when you find a promising fit.",
    icon: BriefcaseBusiness,
    steps: ["Explore specialties and profiles", "Compare experience, availability, and ranges", "Send an inquiry or open WhatsApp"],
    href: "/developers",
    cta: "Browse developers",
    tone: "from-primary/15 to-transparent",
  },
  {
    number: "02",
    label: "For developers",
    title: "Let your work speak clearly.",
    text: "Div is a place for people looking for human web development. Explore how profiles are presented and the kinds of projects visitors are browsing. Existing account holders can use the current sign-in route.",
    icon: Code2,
    steps: ["See how specialties are organized", "Understand what clients can see on profiles", "Sign in if you already have a Div account"],
    href: "/developers",
    cta: "Explore the directory",
    secondaryHref: "/login",
    secondaryCta: "Log in",
    tone: "from-cyan-300/10 to-transparent",
  },
  {
    number: "03",
    label: "For learners",
    title: "Start by taking things apart.",
    text: "The free template library offers practical UI starting points across several types of projects. Browse a category, open a template, and inspect the included features and code.",
    icon: Sprout,
    steps: ["Choose a project type", "Open a template to view its details", "Use the included code as a learning or build starting point"],
    href: "/templates",
    cta: "Browse free templates",
    tone: "from-teal-300/10 to-transparent",
  },
];

export default function HowItWorksPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="div-grain min-h-[100dvh] flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-grow">
          <section className="relative isolate overflow-hidden border-b border-border/50 py-24 md:py-36">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute -right-24 top-10 h-96 w-96 rounded-full border border-primary/15" />
              <div className="absolute -right-4 top-24 h-72 w-72 rounded-full border border-primary/10" />
              <div className="absolute right-28 top-36 h-44 w-44 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute inset-0 opacity-[.1]" style={{ backgroundImage: "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "linear-gradient(to bottom, black, transparent)" }} />
            </div>
            <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .1 } } }} className="container mx-auto px-4 md:px-6">
              <motion.p variants={rise} className="mb-5 font-mono text-xs uppercase tracking-[.22em] text-primary">The Div field guide / 01</motion.p>
              <motion.h1 variants={rise} className="max-w-4xl font-heading text-5xl font-bold leading-[1.04] tracking-[-.05em] sm:text-6xl md:text-7xl">Different reasons<br /><span className="text-primary">to meet here.</span></motion.h1>
              <motion.p variants={rise} className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">Div connects people and businesses with human web developers, and offers free templates for anyone who wants a place to start. Pick your path.</motion.p>
              <motion.div variants={rise} className="mt-9 flex flex-wrap gap-3">
                <Button asChild className="rounded-full px-6" data-testid="button-how-client"><a href="#clients">I have a project <ArrowDown className="ml-2 h-4 w-4" /></a></Button>
                <Button asChild variant="outline" className="rounded-full px-6" data-testid="button-how-learner"><a href="#learners">I want to explore <BookOpen className="ml-2 h-4 w-4" /></a></Button>
              </motion.div>
            </motion.div>
          </section>

          <section className="py-10 md:py-14">
            <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-border/50 px-4 pb-7 md:px-6">
              <p className="font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">Three ways into the marketplace</p>
              <div className="flex gap-2">
                {paths.map((path) => <a key={path.number} href={`#${path.label.toLowerCase().split(" ")[1]}`} data-testid={`link-jump-${path.label.toLowerCase().split(" ")[1]}`} className="rounded-full border border-border/70 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">{path.label}</a>)}
              </div>
            </div>
          </section>

          {paths.map(({ number, label, title, text, icon: Icon, steps, href, cta, secondaryHref, secondaryCta, tone }) => {
            const anchorId = label.toLowerCase().split(" ")[1];
            return (
              <section id={anchorId} key={number} className="scroll-mt-24 py-14 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={rise} className="relative grid overflow-hidden rounded-[2rem] border border-border/70 bg-card/55 lg:grid-cols-[.9fr_1.1fr]">
                    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tone} opacity-70`} />
                    <div className="relative flex flex-col justify-between p-7 md:p-11">
                      <div>
                        <div className="mb-10 flex items-center justify-between"><span className="font-mono text-xs tracking-[.18em] text-primary">{number} / {label.toUpperCase()}</span><Icon className="h-6 w-6 text-primary" /></div>
                        <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
                        <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{text}</p>
                      </div>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild className="rounded-full" data-testid={`button-path-${anchorId}`}><Link href={href}>{cta}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                        {secondaryHref && <Button asChild variant="outline" className="rounded-full" data-testid="button-path-login"><Link href={secondaryHref}>{secondaryCta}</Link></Button>}
                      </div>
                    </div>
                    <div className="relative border-t border-border/60 bg-background/45 p-7 md:p-11 lg:border-l lg:border-t-0">
                      <p className="mb-7 font-mono text-[11px] uppercase tracking-[.2em] text-muted-foreground">A good next step</p>
                      <ol className="space-y-0">
                        {steps.map((step, index) => <li key={step} className="group flex gap-5 border-b border-border/50 py-5 first:pt-0 last:border-0">
                          <span className="font-mono text-xs text-primary/80">0{index + 1}</span>
                          <span className="flex-1 text-sm leading-6 text-foreground/90">{step}</span>
                          {index === 0 && <Search className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />}
                        </li>)}
                      </ol>
                      <div className="mt-5 flex items-center gap-3 rounded-xl border border-border/60 bg-card/50 px-4 py-3 text-xs text-muted-foreground"><MessageCircle className="h-4 w-4 shrink-0 text-primary" /> No extra steps to guess at — follow the links to the existing Div features.</div>
                    </div>
                  </motion.div>
                </div>
              </section>
            );
          })}

          <section className="py-16 md:py-24">
            <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="container mx-auto px-4 md:px-6">
              <div className="flex flex-col justify-between gap-7 rounded-[2rem] border border-primary/20 bg-primary/[.06] p-7 md:flex-row md:items-center md:p-10">
                <div><p className="mb-2 font-mono text-xs uppercase tracking-[.18em] text-primary">Keep exploring</p><h2 className="font-heading text-2xl font-bold sm:text-3xl">Make something with people.</h2><p className="mt-2 text-sm text-muted-foreground">Browse developer profiles, find a free starting point, or learn more about the idea behind Div.</p></div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="rounded-full" data-testid="button-final-developers"><Link href="/developers">Developers</Link></Button>
                  <Button asChild variant="outline" className="rounded-full" data-testid="button-final-templates"><Link href="/templates">Templates</Link></Button>
                  <Link href="/about" data-testid="link-final-about" className="inline-flex items-center gap-2 px-2 text-sm text-primary hover:gap-3 transition-all">About Div <ArrowUpRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </motion.div>
          </section>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
