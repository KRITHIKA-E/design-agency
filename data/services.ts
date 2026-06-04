import {
  Palette,
  Code2,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: 1,
    title: "UI/UX Design",
    description:
      "Design elegant user interfaces and seamless experiences that delight users across every touchpoint.",
    icon: Palette,
  },
  {
    id: 2,
    title: "Web Development",
    description:
      "Build fast, responsive websites and web applications using modern frontend and backend technologies.",
    icon: Code2,
  },
  {
    id: 3,
    title: "Branding",
    description:
      "Craft memorable brand identity systems, visual language, and messaging that set you apart.",
    icon: Smartphone,
  },
  {
    id: 4,
    title: "Digital Marketing",
    description:
      "Boost your online presence with targeted campaigns, social media strategy, and performance analysis.",
    icon: Zap,
  },
];
