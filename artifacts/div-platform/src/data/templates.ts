export interface Template {
  id: string;
  name: string;
  category: 'Dashboards' | 'Portfolio' | 'E-commerce' | 'Restaurant' | 'Hotel' | 'SaaS Landing';
  description: string;
  features: string[];
  previewImage: string;
  codeSnippet: string;
}

export const templates: Template[] = [
  {
    id: "tpl-1",
    name: "Nexus Admin",
    category: "Dashboards",
    description: "A dark-mode first admin dashboard with intricate charting and complex data tables.",
    features: ["Responsive Sidebar", "Chart.js Integration", "Data Table with Sorting", "Dark/Light Toggle"],
    previewImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format",
    codeSnippet: `import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export function SalesWidget({ data }) {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Monthly Revenue</CardTitle>
      </CardHeader>
      <CardContent className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2} 
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}`
  },
  {
    id: "tpl-2",
    name: "Aura Creative",
    category: "Portfolio",
    description: "Minimalist portfolio template for designers and photographers emphasizing large imagery.",
    features: ["Masonry Grid", "Smooth Scroll", "Page Transitions", "Lightbox Gallery"],
    previewImage: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=500&fit=crop&auto=format",
    codeSnippet: `import { motion } from "framer-motion";

export function GalleryItem({ item }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-xl aspect-[4/5] group"
    >
      <img 
        src={item.url} 
        alt={item.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
        <h3 className="text-white font-heading text-xl">{item.title}</h3>
      </div>
    </motion.div>
  );
}`
  },
  {
    id: "tpl-3",
    name: "Lumina Shop",
    category: "E-commerce",
    description: "High-conversion product page template focused on quick checkout and variant selection.",
    features: ["Image Magnifier", "Cart Drawer", "Variant Selector", "Sticky Add to Cart"],
    previewImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&auto=format",
    codeSnippet: `import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ProductHero({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div className="rounded-2xl overflow-hidden bg-muted">
        <img src={product.image} className="w-full h-auto" />
      </div>
      <div className="flex flex-col justify-center">
        <h1 className="text-4xl font-heading mb-4">{product.name}</h1>
        <p className="text-2xl text-primary font-bold mb-8">{product.price}</p>
        
        <div className="flex gap-4 mb-8">
          {product.sizes.map(size => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={\`px-4 py-2 border rounded-md \${selectedSize === size ? 'border-primary text-primary' : 'border-border'}\`}
            >
              {size}
            </button>
          ))}
        </div>
        
        <Button size="lg" className="w-full">Add to Cart</Button>
      </div>
    </div>
  );
}`
  },
  {
    id: "tpl-4",
    name: "Gusto",
    category: "Restaurant",
    description: "Elegant layout for fine dining featuring online reservations and dynamic menus.",
    features: ["Menu Filter", "Reservation Form", "Hero Video Background", "Instagram Feed"],
    previewImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop&auto=format",
    codeSnippet: `export function MenuItem({ name, description, price, isVegan }) {
  return (
    <div className="flex justify-between items-baseline border-b border-border/50 py-4">
      <div className="pr-8">
        <div className="flex items-center gap-2">
          <h4 className="font-heading text-lg font-bold">{name}</h4>
          {isVegan && <span className="text-xs text-primary px-2 py-0.5 border border-primary/30 rounded-full">V</span>}
        </div>
        <p className="text-muted-foreground text-sm mt-1">{description}</p>
      </div>
      <div className="font-heading font-bold text-lg whitespace-nowrap">
        {price}
      </div>
    </div>
  );
}`
  },
  {
    id: "tpl-5",
    name: "Oasis Resort",
    category: "Hotel",
    description: "Luxurious hotel template prioritizing visual splendor and room booking.",
    features: ["Availability Calendar", "Room Gallery", "Amenities Grid", "Interactive Map"],
    previewImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
    codeSnippet: `import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

export function BookingWidget() {
  return (
    <div className="bg-card p-6 rounded-xl border shadow-xl">
      <h3 className="font-heading text-xl mb-4">Check Availability</h3>
      <div className="grid gap-4">
        <div className="p-4 border rounded-md">
          <Calendar mode="range" className="mx-auto" />
        </div>
        <div className="flex gap-4">
          <select className="flex-1 bg-background border rounded-md px-3 py-2">
            <option>2 Adults</option>
            <option>1 Adult</option>
          </select>
          <Button className="flex-1">Search Rooms</Button>
        </div>
      </div>
    </div>
  );
}`
  },
  {
    id: "tpl-6",
    name: "Launchpad",
    category: "SaaS Landing",
    description: "High-impact SaaS landing page to capture emails and explain core value props.",
    features: ["Pricing Toggle", "Testimonial Carousel", "Feature Highlights", "Animated Stats"],
    previewImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop&auto=format",
    codeSnippet: `import { Check } from "lucide-react";

export function PricingCard({ plan }) {
  return (
    <div className={\`p-8 rounded-2xl border \${plan.popular ? 'border-primary bg-primary/5' : 'border-border bg-card'}\`}>
      {plan.popular && <div className="text-primary text-sm font-bold mb-4 uppercase tracking-wider">Most Popular</div>}
      <h3 className="text-2xl font-heading mb-2">{plan.name}</h3>
      <div className="flex items-end gap-2 mb-6">
        <span className="text-4xl font-bold">{plan.price}</span>
        <span className="text-muted-foreground pb-1">/mo</span>
      </div>
      <ul className="space-y-3 mb-8">
        {plan.features.map(f => (
          <li key={f} className="flex items-center gap-3 text-sm">
            <Check className="w-5 h-5 text-primary" />
            {f}
          </li>
        ))}
      </ul>
      <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
        Get Started
      </Button>
    </div>
  );
}`
  }
];
