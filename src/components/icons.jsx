import { SiHtml5, SiCss, SiJavascript, SiReact, SiVuedotjs, SiPhp, SiWordpress, SiWebflow, SiFigma } from "react-icons/si";
import {
  Server, Smartphone, Palette, Code2, Database, PenTool, Workflow, Heart, Layers, Grid3x3, Rocket, Wrench,
  FileText, Users, MessageCircle, Clock, Zap, Globe,
} from "lucide-react";

const map = {
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  react: SiReact,
  vue: SiVuedotjs,
  php: SiPhp,
  wordpress: SiWordpress,
  webflow: SiWebflow,
  figma: SiFigma,
  server: Server,
  responsive: Smartphone,
  canva: Palette,
  code: Code2,
  database: Database,
  pen: PenTool,
  workflow: Workflow,
  heart: Heart,
  layers: Layers,
  grid: Grid3x3,
  rocket: Rocket,
  wrench: Wrench,
  report: FileText,
  users: Users,
  chat: MessageCircle,
  clock: Clock,
  zap: Zap,
  globe: Globe,
};

export function Icon({ name, size = 16, className = "" }) {
  const C = map[name] || Code2;
  return <C size={size} className={className} />;
}
