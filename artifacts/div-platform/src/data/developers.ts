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

export const developers: Developer[] = [
  {
    id: "dev-1",
    name: "Alex Morgan",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&auto=format",
    title: "Senior Frontend Engineer",
    specialization: "Dashboards",
    rating: 4.9,
    reviewCount: 42,
    pricePerProject: "$800–$2,000",
    available: true,
    bio: "Data visualization expert. I build dashboards that actually make sense to stakeholders.",
    whatsapp: "15551000001"
  },
  {
    id: "dev-2",
    name: "Lena Petrov",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&auto=format",
    title: "Creative Developer",
    specialization: "Portfolios",
    rating: 5.0,
    reviewCount: 18,
    pricePerProject: "$1,200–$3,500",
    available: true,
    bio: "Award-winning portfolio sites. If you want to stand out, you're in the right place.",
    whatsapp: "15551000002"
  },
  {
    id: "dev-3",
    name: "Omar Hassan",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format",
    title: "Full-Stack Specialist",
    specialization: "E-commerce",
    rating: 4.8,
    reviewCount: 56,
    pricePerProject: "$2,000–$5,000",
    available: false,
    bio: "High-conversion Shopify & custom stores. Built for speed and massive scale.",
    whatsapp: "15551000003"
  },
  {
    id: "dev-4",
    name: "Sofia Chen",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format",
    title: "UI/UX Developer",
    specialization: "Restaurants",
    rating: 4.9,
    reviewCount: 31,
    pricePerProject: "$500–$1,500",
    available: true,
    bio: "Mouth-watering digital experiences for the food industry. Zero template vibes.",
    whatsapp: "15551000004"
  },
  {
    id: "dev-5",
    name: "Marcus Wright",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format",
    title: "Digital Architect",
    specialization: "Hotels",
    rating: 4.7,
    reviewCount: 22,
    pricePerProject: "$3,000–$8,000",
    available: true,
    bio: "Luxury hospitality booking platforms with seamless PMS integrations.",
    whatsapp: "15551000005"
  },
  {
    id: "dev-6",
    name: "Aisha Ndiaye",
    photo: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop&auto=format",
    title: "React Native & Web",
    specialization: "Dashboards",
    rating: 4.9,
    reviewCount: 45,
    pricePerProject: "$1,500–$4,000",
    available: true,
    bio: "Complex admin interfaces that feel incredibly simple to use.",
    whatsapp: "15551000006"
  },
  {
    id: "dev-7",
    name: "James Okafor",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&auto=format",
    title: "E-commerce Engineer",
    specialization: "E-commerce",
    rating: 4.6,
    reviewCount: 14,
    pricePerProject: "$900–$2,500",
    available: true,
    bio: "Stripe and headless commerce integrations. Let's maximize your checkout flow.",
    whatsapp: "15551000007"
  },
  {
    id: "dev-8",
    name: "Yuki Tanaka",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&auto=format",
    title: "Interactive Designer",
    specialization: "Portfolios",
    rating: 5.0,
    reviewCount: 29,
    pricePerProject: "$1,500–$3,000",
    available: false,
    bio: "WebGL and Three.js enthusiast. Websites that don't just scroll, they unfold.",
    whatsapp: "15551000008"
  }
];
