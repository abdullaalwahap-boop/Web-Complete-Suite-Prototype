import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Globe, Cpu, AlertTriangle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-grow">
        {/* HEADER */}
        <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 md:px-6">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-7xl font-heading font-extrabold tracking-tight mb-8"
            >
              The Manifesto
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
            >
              We are drawing a line in the sand. Code is cheap. Context is priceless. It's time to remember why we build in the first place.
            </motion.p>
          </div>
        </section>

        {/* SECTION 1: Humans vs AI */}
        <section className="py-20 md:py-32 px-4 md:px-6 bg-muted/30 border-y border-border/40">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-heading font-bold mb-6">Why humans beat AI.</h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    An AI can write a React component faster than a human. It can scaffold a boilerplate in seconds. But it doesn't know <em>why</em>.
                  </p>
                  <p>
                    It doesn't understand that your checkout flow needs to feel reassuring because you're selling high-ticket items. It doesn't know that your brand voice requires a subtle bounce animation on hover, rather than a harsh snap. It doesn't feel the frustration of a user navigating a dense data table.
                  </p>
                  <p className="text-foreground font-medium border-l-2 border-primary pl-6 py-2 my-8">
                    "AI builds averages. It scrapes the entire internet and outputs the mean. If you want a website that looks exactly like your competitors, use AI. If you want to stand out, hire a human."
                  </p>
                  <p>
                    Great software is an act of empathy. It requires a developer to sit in the shoes of the user and anticipate their needs. Until an AI can feel frustration, it cannot design delight.
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div role="img" aria-label="Abstract illustration of a human-centered web project, from idea to interface" className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-primary/20 bg-[radial-gradient(ellipse_at_70%_20%,hsl(var(--primary)/.16),transparent_48%),linear-gradient(145deg,hsl(var(--card)),hsl(var(--background)))] shadow-2xl">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(hsl(var(--border)) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--border)) 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
                  <div className="absolute left-[9%] top-[16%] w-[58%] rounded-xl border border-border/80 bg-background/90 p-4 shadow-xl sm:p-6">
                    <div className="mb-6 flex items-center gap-2 border-b border-border/70 pb-3"><span className="h-2 w-2 rounded-full bg-primary" /><span className="font-mono text-[10px] uppercase tracking-[.15em] text-muted-foreground">project / intention</span></div>
                    <div className="h-2 w-3/4 rounded-full bg-muted" /><div className="mt-3 h-2 w-1/2 rounded-full bg-muted" />
                    <div className="mt-7 flex items-center gap-3"><div className="h-9 w-9 rounded-full bg-primary/20" /><div className="flex-1"><div className="h-1.5 w-2/3 rounded-full bg-primary/35" /><div className="mt-2 h-1.5 w-1/3 rounded-full bg-muted" /></div></div>
                  </div>
                  <div className="absolute bottom-[12%] right-[8%] w-[48%] rounded-xl border border-primary/30 bg-card/95 p-4 shadow-2xl sm:p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[.14em] text-primary">the human part</span>
                    <p className="mt-3 font-heading text-xl font-semibold leading-tight sm:text-2xl">Listen.<br />Then build.</p>
                    <div className="mt-5 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /><span className="text-[10px] text-muted-foreground">Context shapes the interface</span></div>
                  </div>
                  <div className="absolute bottom-[14%] left-[13%] h-12 w-12 rounded-full border border-primary/25 bg-primary/10 motion-orbit" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Environmental Impact */}
        <section className="py-20 md:py-32 px-4 md:px-6 relative overflow-hidden">
          <div className="container mx-auto max-w-4xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 text-destructive mb-6">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-destructive">Questions of scale.</h2>
              <p className="text-xl text-muted-foreground">Digital infrastructure has a physical footprint. The details depend on where and how it is built and operated.</p>
            </motion.div>

            <div className="grid gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-destructive/20 p-8 md:p-12 rounded-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-destructive/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                <Globe className="w-10 h-10 text-destructive mb-6" />
                  <h3 className="text-2xl font-heading font-bold mb-4">Energy and water use</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Data centers use electricity to run computing equipment and may use water as part of cooling systems. Their resource use and local effects vary with facility design, energy sources, and location. It is worth asking how digital services are powered and operated.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border p-8 md:p-12 rounded-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-br-full -z-10 group-hover:scale-110 transition-transform"></div>
                <Cpu className="w-10 h-10 text-primary mb-6" />
                  <h3 className="text-2xl font-heading font-bold mb-4">The materials behind computing</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Servers and personal devices rely on materials, manufacturing, and global supply chains. Demand for computing hardware changes over time, and the effects differ across components and markets. Thoughtful use and longer-lived equipment are part of a broader conversation about the web's footprint.
                </p>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-20 text-center"
            >
              <h3 className="text-2xl font-heading font-bold mb-6">Choose thoughtful work.</h3>
              <p className="text-muted-foreground mb-8">Div makes space for human collaboration and practical building blocks. It is one small part of a larger conversation about how the internet is made.</p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
