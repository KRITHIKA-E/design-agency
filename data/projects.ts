export interface Project {
  id: number;
  title: string;
  image: string;
  category: string;
  description: string;
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Luna Creative",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop",
    category: "Web Design",
    description: "A modern portfolio for a creative studio.",
    link: "#",
  },
  {
    id: 2,
    title: "Pulse App",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop",
    category: "App Design",
    description: "Health and fitness tracking application.",
    link: "#",
  },
  {
    id: 3,
    title: "Echo Commerce",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&w=1200&fit=crop&q=80",
    category: "E-commerce",
    description: "E-commerce platform redesign.",
    link: "#",
  },
  {
    id: 4,
    title: "Neural Dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&w=1200&fit=crop&q=80",
    category: "Dashboard",
    description: "Analytics dashboard for data insights.",
    link: "#",
  },
  {
    id: 5,
    title: "Spark Social",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&w=1200&fit=crop&q=80",
    category: "Platform",
    description: "Social media marketing platform.",
    link: "#",
  },
  {
    id: 6,
    title: "Vertex Agency",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&w=1200&fit=crop&q=80",
    category: "Web Design",
    description: "Design agency website.",
    link: "#",
  },
];
