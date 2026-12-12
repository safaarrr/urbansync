import { Globe, AppWindow, Palette, Clapperboard, Megaphone, type LucideIcon } from "lucide-react";

export const nav = [
  { label: "About", href: "/#about" }, { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" }, { label: "Process", href: "/#process" }, { label: "Contact", href: "/#contact" },
];
export type Service = { title: string; text: string; icon: LucideIcon };
export const services: Service[] = [
  { title: "Website Development", text: "Fast, responsive sites that load quickly and are easy for you to update.", icon: Globe },
  { title: "Web Application Development", text: "Dashboards, portals and custom tools built to run your business.", icon: AppWindow },
  { title: "Branding & Design", text: "Logos, colour and type systems that make you recognisable everywhere.", icon: Palette },
  { title: "Video Production & Editing", text: "Reels, ads and brand films, from script and shoot to final cut.", icon: Clapperboard },
  { title: "Digital Marketing", text: "Social, search and campaigns that bring the right people to your door.", icon: Megaphone },
];
export type Project = {
  slug: string; name: string; type: string; from: string; to: string;
  image?: string; // file in public/images
  video?: string; // optional hover loop, file in public/videos
};
export const projects: Project[] = [
  { slug: "bloom-atelier", name: "Bloom Atelier", type: "Branding · Website", from: "#7F5BB5", to: "#F08C9B", image: "/images/bloom-atelier.jpg" },
  { slug: "northline-logistics", name: "Northline Logistics", type: "Web application", from: "#2A1840", to: "#7F5BB5", image: "/images/northline.jpg" },
  { slug: "saffron-and-co", name: "Saffron & Co.", type: "Video · Social", from: "#F08C9B", to: "#FBB291", image: "/images/saffron.jpg", video: "/videos/saffron.mp4" },
  { slug: "orbit-fitness", name: "Orbit Fitness", type: "Website · Marketing", from: "#7F5BB5", to: "#FBB291", image: "/images/orbit.jpg" },
];
export const process = [
  { title: "Listen", text: "We learn your business, your customers and what success looks like." },
  { title: "Shape", text: "Strategy, wireframes and a visual direction you approve before we build." },
  { title: "Build", text: "Design, code and edit in short cycles, with progress you can see." },
  { title: "Launch & grow", text: "We ship, measure and keep improving after day one." },
];
export const reasons = [
  { title: "One team, every format", text: "Design, code, video and marketing under one roof, so your brand looks and sounds the same everywhere." },
  { title: "Built to perform", text: "Fast load times, clean code and mobile-first layouts on every project." },
  { title: "Clear communication", text: "A named point of contact, weekly updates and no jargon." },
  { title: "Made to move", text: "Motion and interaction are part of our craft, not an afterthought." },
];
export const stats = [
  { value: 5, suffix: "", label: "core services" },
  { value: 100, suffix: "%", label: "custom-built" },
  { value: 24, suffix: "h", label: "reply time" },
];
