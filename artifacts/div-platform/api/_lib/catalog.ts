// Catalog data served by the Div API.
// Seeded from the prototype's sample data (artifacts/div-platform/src/data).
export type Specialization = 'Dashboards' | 'Portfolios' | 'E-commerce' | 'Restaurants' | 'Hotels';

export interface Developer {
  id: string;
  name: string;
  photo: string;
  title: string;
  specialization: Specialization;
  rating: number;
  reviewCount: number;
  pricePerProject: string;
  available: boolean;
  bio: string;
  whatsapp: string;
}

export interface Template {
  id: string;
  name: string;
  category: 'Dashboards' | 'Portfolio' | 'E-commerce' | 'Restaurant' | 'Hotel' | 'SaaS Landing';
  description: string;
  features: string[];
  previewImage: string;
  codeSnippet: string;
}

export const developers: Developer[] = [
  {
    "id": "dev-1",
    "name": "Alex Morgan",
    "photo": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&auto=format",
    "title": "Senior Frontend Engineer",
    "specialization": "Dashboards",
    "rating": 4.9,
    "reviewCount": 42,
    "pricePerProject": "$800–$2,000",
    "available": true,
    "bio": "Data visualization expert. I build dashboards that actually make sense to stakeholders.",
    "whatsapp": "15551000001"
  },
  {
    "id": "dev-2",
    "name": "Lena Petrov",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&auto=format",
    "title": "Creative Developer",
    "specialization": "Portfolios",
    "rating": 5,
    "reviewCount": 18,
    "pricePerProject": "$1,200–$3,500",
    "available": true,
    "bio": "Award-winning portfolio sites. If you want to stand out, you're in the right place.",
    "whatsapp": "15551000002"
  },
  {
    "id": "dev-3",
    "name": "Omar Hassan",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format",
    "title": "Full-Stack Specialist",
    "specialization": "E-commerce",
    "rating": 4.8,
    "reviewCount": 56,
    "pricePerProject": "$2,000–$5,000",
    "available": false,
    "bio": "High-conversion Shopify & custom stores. Built for speed and massive scale.",
    "whatsapp": "15551000003"
  },
  {
    "id": "dev-4",
    "name": "Sofia Chen",
    "photo": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format",
    "title": "UI/UX Developer",
    "specialization": "Restaurants",
    "rating": 4.9,
    "reviewCount": 31,
    "pricePerProject": "$500–$1,500",
    "available": true,
    "bio": "Mouth-watering digital experiences for the food industry. Zero template vibes.",
    "whatsapp": "15551000004"
  },
  {
    "id": "dev-5",
    "name": "Marcus Wright",
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format",
    "title": "Digital Architect",
    "specialization": "Hotels",
    "rating": 4.7,
    "reviewCount": 22,
    "pricePerProject": "$3,000–$8,000",
    "available": true,
    "bio": "Luxury hospitality booking platforms with seamless PMS integrations.",
    "whatsapp": "15551000005"
  },
  {
    "id": "dev-6",
    "name": "Aisha Ndiaye",
    "photo": "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop&auto=format",
    "title": "React Native & Web",
    "specialization": "Dashboards",
    "rating": 4.9,
    "reviewCount": 45,
    "pricePerProject": "$1,500–$4,000",
    "available": true,
    "bio": "Complex admin interfaces that feel incredibly simple to use.",
    "whatsapp": "15551000006"
  },
  {
    "id": "dev-7",
    "name": "James Okafor",
    "photo": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&auto=format",
    "title": "E-commerce Engineer",
    "specialization": "E-commerce",
    "rating": 4.6,
    "reviewCount": 14,
    "pricePerProject": "$900–$2,500",
    "available": true,
    "bio": "Stripe and headless commerce integrations. Let's maximize your checkout flow.",
    "whatsapp": "15551000007"
  },
  {
    "id": "dev-8",
    "name": "Yuki Tanaka",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&auto=format",
    "title": "Interactive Designer",
    "specialization": "Portfolios",
    "rating": 5,
    "reviewCount": 29,
    "pricePerProject": "$1,500–$3,000",
    "available": false,
    "bio": "WebGL and Three.js enthusiast. Websites that don't just scroll, they unfold.",
    "whatsapp": "15551000008"
  }
];

export const templates: Template[] = [
  {
    "id": "tpl-1",
    "name": "Nexus Admin",
    "category": "Dashboards",
    "description": "A dark-mode first admin dashboard with intricate charting and complex data tables.",
    "features": [
      "Responsive Sidebar",
      "Chart.js Integration",
      "Data Table with Sorting",
      "Dark/Light Toggle"
    ],
    "previewImage": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format",
    "codeSnippet": "import { Card, CardHeader, CardTitle, CardContent } from \"@/components/ui/card\";\nimport { LineChart, Line, ResponsiveContainer } from \"recharts\";\n\nexport function SalesWidget({ data }) {\n  return (\n    <Card className=\"bg-card\">\n      <CardHeader>\n        <CardTitle className=\"text-lg font-bold\">Monthly Revenue</CardTitle>\n      </CardHeader>\n      <CardContent className=\"h-64\">\n        <ResponsiveContainer width=\"100%\" height=\"100%\">\n          <LineChart data={data}>\n            <Line \n              type=\"monotone\" \n              dataKey=\"value\" \n              stroke=\"hsl(var(--primary))\" \n              strokeWidth={2} \n            />\n          </LineChart>\n        </ResponsiveContainer>\n      </CardContent>\n    </Card>\n  );\n}"
  },
  {
    "id": "tpl-2",
    "name": "Aura Creative",
    "category": "Portfolio",
    "description": "Minimalist portfolio template for designers and photographers emphasizing large imagery.",
    "features": [
      "Masonry Grid",
      "Smooth Scroll",
      "Page Transitions",
      "Lightbox Gallery"
    ],
    "previewImage": "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=500&fit=crop&auto=format",
    "codeSnippet": "import { motion } from \"framer-motion\";\n\nexport function GalleryItem({ item }) {\n  return (\n    <motion.div\n      whileHover={{ scale: 1.02 }}\n      className=\"relative overflow-hidden rounded-xl aspect-[4/5] group\"\n    >\n      <img \n        src={item.url} \n        alt={item.title} \n        className=\"w-full h-full object-cover transition-transform duration-500 group-hover:scale-110\"\n      />\n      <div className=\"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6\">\n        <h3 className=\"text-white font-heading text-xl\">{item.title}</h3>\n      </div>\n    </motion.div>\n  );\n}"
  },
  {
    "id": "tpl-3",
    "name": "Lumina Shop",
    "category": "E-commerce",
    "description": "High-conversion product page template focused on quick checkout and variant selection.",
    "features": [
      "Image Magnifier",
      "Cart Drawer",
      "Variant Selector",
      "Sticky Add to Cart"
    ],
    "previewImage": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&auto=format",
    "codeSnippet": "import { useState } from \"react\";\nimport { Button } from \"@/components/ui/button\";\n\nexport function ProductHero({ product }) {\n  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);\n\n  return (\n    <div className=\"grid md:grid-cols-2 gap-12\">\n      <div className=\"rounded-2xl overflow-hidden bg-muted\">\n        <img src={product.image} className=\"w-full h-auto\" />\n      </div>\n      <div className=\"flex flex-col justify-center\">\n        <h1 className=\"text-4xl font-heading mb-4\">{product.name}</h1>\n        <p className=\"text-2xl text-primary font-bold mb-8\">{product.price}</p>\n        \n        <div className=\"flex gap-4 mb-8\">\n          {product.sizes.map(size => (\n            <button\n              key={size}\n              onClick={() => setSelectedSize(size)}\n              className={`px-4 py-2 border rounded-md ${selectedSize === size ? 'border-primary text-primary' : 'border-border'}`}\n            >\n              {size}\n            </button>\n          ))}\n        </div>\n        \n        <Button size=\"lg\" className=\"w-full\">Add to Cart</Button>\n      </div>\n    </div>\n  );\n}"
  },
  {
    "id": "tpl-4",
    "name": "Gusto",
    "category": "Restaurant",
    "description": "Elegant layout for fine dining featuring online reservations and dynamic menus.",
    "features": [
      "Menu Filter",
      "Reservation Form",
      "Hero Video Background",
      "Instagram Feed"
    ],
    "previewImage": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop&auto=format",
    "codeSnippet": "export function MenuItem({ name, description, price, isVegan }) {\n  return (\n    <div className=\"flex justify-between items-baseline border-b border-border/50 py-4\">\n      <div className=\"pr-8\">\n        <div className=\"flex items-center gap-2\">\n          <h4 className=\"font-heading text-lg font-bold\">{name}</h4>\n          {isVegan && <span className=\"text-xs text-primary px-2 py-0.5 border border-primary/30 rounded-full\">V</span>}\n        </div>\n        <p className=\"text-muted-foreground text-sm mt-1\">{description}</p>\n      </div>\n      <div className=\"font-heading font-bold text-lg whitespace-nowrap\">\n        {price}\n      </div>\n    </div>\n  );\n}"
  },
  {
    "id": "tpl-5",
    "name": "Oasis Resort",
    "category": "Hotel",
    "description": "Luxurious hotel template prioritizing visual splendor and room booking.",
    "features": [
      "Availability Calendar",
      "Room Gallery",
      "Amenities Grid",
      "Interactive Map"
    ],
    "previewImage": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
    "codeSnippet": "import { Calendar } from \"@/components/ui/calendar\";\nimport { Button } from \"@/components/ui/button\";\n\nexport function BookingWidget() {\n  return (\n    <div className=\"bg-card p-6 rounded-xl border shadow-xl\">\n      <h3 className=\"font-heading text-xl mb-4\">Check Availability</h3>\n      <div className=\"grid gap-4\">\n        <div className=\"p-4 border rounded-md\">\n          <Calendar mode=\"range\" className=\"mx-auto\" />\n        </div>\n        <div className=\"flex gap-4\">\n          <select className=\"flex-1 bg-background border rounded-md px-3 py-2\">\n            <option>2 Adults</option>\n            <option>1 Adult</option>\n          </select>\n          <Button className=\"flex-1\">Search Rooms</Button>\n        </div>\n      </div>\n    </div>\n  );\n}"
  },
  {
    "id": "tpl-6",
    "name": "Launchpad",
    "category": "SaaS Landing",
    "description": "High-impact SaaS landing page to capture emails and explain core value props.",
    "features": [
      "Pricing Toggle",
      "Testimonial Carousel",
      "Feature Highlights",
      "Animated Stats"
    ],
    "previewImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop&auto=format",
    "codeSnippet": "import { Check } from \"lucide-react\";\n\nexport function PricingCard({ plan }) {\n  return (\n    <div className={`p-8 rounded-2xl border ${plan.popular ? 'border-primary bg-primary/5' : 'border-border bg-card'}`}>\n      {plan.popular && <div className=\"text-primary text-sm font-bold mb-4 uppercase tracking-wider\">Most Popular</div>}\n      <h3 className=\"text-2xl font-heading mb-2\">{plan.name}</h3>\n      <div className=\"flex items-end gap-2 mb-6\">\n        <span className=\"text-4xl font-bold\">{plan.price}</span>\n        <span className=\"text-muted-foreground pb-1\">/mo</span>\n      </div>\n      <ul className=\"space-y-3 mb-8\">\n        {plan.features.map(f => (\n          <li key={f} className=\"flex items-center gap-3 text-sm\">\n            <Check className=\"w-5 h-5 text-primary\" />\n            {f}\n          </li>\n        ))}\n      </ul>\n      <Button className=\"w-full\" variant={plan.popular ? \"default\" : \"outline\"}>\n        Get Started\n      </Button>\n    </div>\n  );\n}"
  }
];
