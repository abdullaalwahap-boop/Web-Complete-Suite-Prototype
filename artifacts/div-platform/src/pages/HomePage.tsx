import { useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Compass, Layers3, Search, Sparkles, UsersRound, Waypoints } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DeveloperCard } from "@/components/DeveloperCard";
import { TemplateCard } from "@/components/TemplateCard";
import { TemplateModal } from "@/components/TemplateModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type Template } from "@/data/templates";
import { useDevelopers, useTemplates } from "@/hooks/useCatalog";

const reveal: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};
const categories = [
  { name: "Dashboards", note: "Make complex data legible", icon: Layers3 },
  { name: "Portfolios", note: "Put your work in its best light", icon: Sparkles },
  { name: "E-commerce", note: "Turn browsing into buying", icon: Waypoints },
  { name: "Restaurants", note: "Bring the menu online", icon: Compass },
  { name: "Hotels", note: "Welcome guests before arrival", icon: UsersRound },
];

export default function HomePage() {
  const { developers } = useDevelopers();
  const { templates } = useTemplates();
  const [search, setSearch] = useState("");
  const [, setLocation] = useLocation();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocation(search.trim() ? `/developers?q=${encodeURIComponent(search.trim())}` : "/developers");
  };
  const openCategory = (category: string) => setLocation(`/developers?q=${encodeURIComponent(category)}`);

  return (
    <MotionConfig reducedMotion="user">
      <div className="div-grain min-h-[100dvh] flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-grow">
          <section className="relative isolate min-h-[680px] flex items-center overflow-hidden border-b border-border/50">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="motion-orbit absolute -right-48 top-10 h-[34rem] w-[34rem] rounded-full border border-primary/15" />
              <div className="motion-orbit absolute -right-20 top-36 h-[25rem] w-[25rem] rounded-full border border-primary/10" style={{ animationDelay: "-5s" }} />
              <div className="absolute right-[12%] top-[22%] h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />
              <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "linear-gradient(to bottom, black, transparent 85%)" }} />
            </div>
            <div className="container mx-auto grid items-center gap-14 px-4 py-24 md:px-6 md:py-32 lg:grid-cols-[1.08fr_.92fr]">
              <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
                <motion.div variants={reveal} className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-primary">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> A place to build with people
                </motion.div>
                <motion.h1 variants={reveal} className="mb-7 max-w-4xl font-heading text-5xl font-bold leading-[1.03] tracking-[-.055em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                  Good work is still <span className="relative text-primary">human<span className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-100 bg-primary/55" /></span>.
                </motion.h1>
                <motion.p variants={reveal} className="mb-9 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                  Find a developer who gets what you’re trying to make. Or start with a free template and make the web a little more yours.
                </motion.p>
                <motion.form variants={reveal} onSubmit={handleSearch} className="group relative flex max-w-2xl items-center rounded-2xl border border-border/80 bg-card/90 p-1.5 shadow-2xl shadow-primary/5 transition-colors focus-within:border-primary/60">
                  <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <Input aria-label="Search developers by skill or name" data-testid="input-home-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try “portfolio”, “React”, or “Sofia”" className="h-12 border-0 bg-transparent px-3 shadow-none focus-visible:ring-0" />
                  <Button type="submit" data-testid="button-home-search" className="h-11 shrink-0 rounded-xl px-5">Find a developer <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </motion.form>
                <motion.div variants={reveal} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
                  <span className="uppercase tracking-[.14em]">Explore</span>
                  {["Dashboards", "Portfolios", "E-commerce"].map((tag) => (
                    <button key={tag} onClick={() => openCategory(tag)} data-testid={`button-quick-category-${tag.toLowerCase().replaceAll(" ", "-")}`} className="rounded-full border border-border/70 px-3 py-1.5 transition-colors hover:border-primary/50 hover:text-primary">{tag}</button>
                  ))}
                </motion.div>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.94, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.18 }} className="relative mx-auto w-full max-w-[490px]">
                <div className="absolute -inset-5 rounded-[2.5rem] bg-primary/10 blur-3xl" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /><span className="font-mono text-[11px] uppercase tracking-[.14em] text-muted-foreground">div / marketplace</span></div>
                    <span className="font-mono text-[11px] text-primary">01—05</span>
                  </div>
                  <div className="space-y-4 p-5">
                    {developers.slice(0, 3).map((dev, index) => (
                      <motion.div key={dev.id} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.48 + index * 0.12 }} className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors ${index === 0 ? "border-primary/30 bg-primary/[.06]" : "border-border/60 bg-background/60"}`}>
                        <img src={dev.photo} alt={`${dev.name}, ${dev.title}`} className="h-12 w-12 rounded-xl object-cover" />
                        <div className="min-w-0 flex-1"><p className="truncate font-heading font-semibold">{dev.name}</p><p className="truncate text-xs text-muted-foreground">{dev.title}</p></div>
                        <span className="hidden rounded-full bg-secondary px-2.5 py-1 text-[10px] text-muted-foreground sm:block">{dev.specialization}</span>
                        <span className={`h-2 w-2 rounded-full ${dev.available ? "bg-emerald-400" : "bg-muted-foreground"}`} title={dev.available ? "Available" : "Busy"} />
                      </motion.div>
                    ))}
                    <Link href="/developers" data-testid="link-hero-browse-developers" className="flex items-center justify-between rounded-xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
                      Meet the developers <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="motion-orbit absolute -bottom-8 -left-8 hidden rounded-2xl border border-primary/20 bg-background/90 px-4 py-3 shadow-xl sm:block">
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted-foreground">The starting point</p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-semibold"><Code2 className="h-4 w-4 text-primary" /> People, not profiles alone.</p>
                </div>
              </motion.div>
            </div>
            <a href="#discover" aria-label="Scroll to explore Div" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted-foreground md:block"><ArrowDown className="h-5 w-5" /></a>
          </section>

          <section id="discover" className="py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={stagger} className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div><motion.p variants={reveal} className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-primary">Find your kind of build</motion.p><motion.h2 variants={reveal} className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Start with what you’re making.</motion.h2></div>
                <motion.p variants={reveal} className="max-w-md text-sm leading-7 text-muted-foreground">Browse people by the kind of work they do, then reach out when someone feels like the right fit.</motion.p>
              </motion.div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {categories.map(({ name, note, icon: Icon }, index) => (
                  <motion.button key={name} onClick={() => openCategory(name)} data-testid={`button-category-${name.toLowerCase()}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }} whileTap={{ scale: .98 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .07 }} className="group relative min-h-44 overflow-hidden rounded-2xl border border-border/70 bg-card p-5 text-left transition-colors hover:border-primary/40">
                    <span className="absolute -right-6 -top-7 h-24 w-24 rounded-full bg-primary/[.06] transition-transform duration-500 group-hover:scale-[1.8]" />
                    <Icon className="relative mb-8 h-5 w-5 text-primary transition-transform duration-300 group-hover:-translate-y-1" />
                    <span className="relative block font-heading text-lg font-semibold">{name}</span>
                    <span className="relative mt-1 block text-xs leading-5 text-muted-foreground">{note}</span>
                    <ArrowUpRight className="absolute bottom-5 right-5 h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                  </motion.button>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-border/50 bg-card/35 py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6">
              <div className="mb-11 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                  <motion.p variants={reveal} className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-primary">Independent minds, real craft</motion.p>
                  <motion.h2 variants={reveal} className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Meet the people behind the pixels.</motion.h2>
                </motion.div>
                <Button asChild variant="outline" className="w-fit rounded-full" data-testid="button-all-developers"><Link href="/developers">Explore all developers <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              </div>
              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {developers.slice(0, 4).map((dev, index) => <motion.div key={dev.id} variants={reveal} transition={{ delay: index * .07 }} whileHover={{ y: -4 }}><DeveloperCard developer={dev} /></motion.div>)}
              </motion.div>
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-border/60 bg-background/60 px-5 py-4">
                <p className="text-sm text-muted-foreground">Explore each profile for specialties, availability, and project ranges.</p>
                <Link href="/developers" className="hidden items-center gap-2 text-sm font-semibold text-primary sm:inline-flex" data-testid="link-all-developers">Browse directory <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden py-20 md:py-28">
            <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary/[.07] blur-[110px]" />
            <div className="container relative mx-auto px-4 md:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-[.75fr_1.25fr]">
                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-primary">A good place to begin</p>
                  <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Useful starts.<br /><span className="text-muted-foreground">No price tag.</span></h2>
                  <p className="mt-5 max-w-md leading-7 text-muted-foreground">Browse the free template shelf for practical starting points, from dashboards to portfolio layouts. Open one to inspect what’s included.</p>
                  <Button asChild variant="outline" className="mt-7 rounded-full" data-testid="button-template-library"><Link href="/templates">Explore free templates <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                </motion.div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {templates.slice(0, 2).map((template, index) => <motion.div key={template.id} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }} whileHover={{ y: -4 }}><TemplateCard template={template} onClick={() => setSelectedTemplate(template)} /></motion.div>)}
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {templates.slice(2, 5).map((template, index) => (
                  <motion.button key={template.id} onClick={() => setSelectedTemplate(template)} data-testid={`button-template-preview-${template.id}`} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ x: 4 }} viewport={{ once: true }} transition={{ delay: index * .06 }} className="flex items-center justify-between rounded-xl border border-border/60 bg-card/60 px-4 py-3 text-left hover:border-primary/40">
                    <span><span className="block text-sm font-semibold">{template.name}</span><span className="mt-0.5 block text-xs text-muted-foreground">{template.category}</span></span><ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </motion.button>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-border/50 bg-primary/[.07] py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mx-auto max-w-4xl text-center">
                <motion.div variants={reveal} className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary"><Waypoints className="h-6 w-6" /></motion.div>
                <motion.p variants={reveal} className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-primary">A clearer way to begin</motion.p>
                <motion.h2 variants={reveal} className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">Three ways into Div.<br /><span className="text-primary">One shared web.</span></motion.h2>
                <motion.p variants={reveal} className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">Whether you have a project, build for a living, or want a starting point to learn from, there’s a route that meets you where you are.</motion.p>
                <motion.div variants={reveal} className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button asChild size="lg" className="rounded-full px-6" data-testid="button-how-it-works"><Link href="/how-it-works">See how it works <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full px-6" data-testid="button-about-div"><Link href="/about">Why Div exists</Link></Button>
                </motion.div>
              </motion.div>
            </div>
          </section>

          <section className="py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-primary">People first, by design</p>
                  <h2 className="max-w-3xl font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Code is a tool.<br />Understanding is the work.</h2>
                  <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">Div is built around the value of human context: listening closely, making thoughtful choices, and creating for the people who will use what we build. Read the thinking behind the platform.</p>
                </div>
                <Button asChild variant="outline" className="w-fit rounded-full" data-testid="button-read-manifesto"><Link href="/about">Read the manifesto <ArrowUpRight className="ml-2 h-4 w-4" /></Link></Button>
              </div>
              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {[
                  { index: "01", title: "Start with the why", text: "A conversation about the problem comes before a pile of code." },
                  { index: "02", title: "Make it make sense", text: "Good digital work fits the people, goals, and constraints it serves." },
                  { index: "03", title: "Keep the web open", text: "Free templates make practical building blocks easier to explore and reuse." },
                ].map((item, index) => <motion.div key={item.index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .09 }} className="rounded-2xl border border-border/60 bg-card/60 p-6">
                  <span className="font-mono text-xs text-primary">{item.index} / PRINCIPLE</span><h3 className="mt-5 font-heading text-xl font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </motion.div>)}
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <AnimatePresence><TemplateModal template={selectedTemplate} isOpen={!!selectedTemplate} onClose={() => setSelectedTemplate(null)} /></AnimatePresence>
      </div>
    </MotionConfig>
  );
}
