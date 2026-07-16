import {
  ArrowLeftRight,
  CloudUpload,
  CreditCard,
  HelpCircle,
  Home,
  Image,
  ImageOff,
  ImageUp,
  Layers3,
  Star,
  UserCircle,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  icon: LucideIcon;
  active?: boolean;
}

export const navItems: NavItem[] = [
  { label: "Home", icon: Home, active: true },
  { label: "Image Studio", icon: Image },
  { label: "AI Headshot", icon: UserCircle },
  { label: "Face Swap", icon: ArrowLeftRight },
  { label: "Upscale", icon: ImageUp },
  { label: "Background Remover", icon: ImageOff },
];

export const libraryItems: NavItem[] = [
  { label: "Styles", icon: Layers3 },
  { label: "My favourites", icon: Star },
  { label: "My uploads", icon: CloudUpload },
];

export const footerItems: NavItem[] = [
  { label: "Pricing", icon: CreditCard },
  { label: "Help Center", icon: HelpCircle },
];

export interface RecentRow {
  label: string;
  unfinished?: boolean;
  truncate?: boolean;
}

export const recentRows: RecentRow[] = [
  { label: "AI Headshots", unfinished: true },
  { label: "Profile photo for Lin...", truncate: true },
  { label: "Facebook post" },
];

export interface ComposerSelector {
  id: string;
  label: string;
  value: string;
  options: string[];
}

export const composerSelectors: ComposerSelector[] = [
  {
    id: "model",
    label: "Model",
    value: "Nano Banana 2 Lite",
    options: ["Nano Banana 2 Lite", "Nano Banana 2 Pro", "Seedream 4.0"],
  },
  {
    id: "output",
    label: "Output",
    value: "1:1",
    options: ["1:1", "4:3", "16:9", "9:16"],
  },
  {
    id: "style",
    label: "Style",
    value: "No style",
    options: ["No style", "Cinematic", "Anime", "3D Render", "Photorealistic"],
  },
];

export interface ToolCard {
  id: string;
  title: string;
  description: string;
  before: string;
  after: string;
  afterCheckerboard?: boolean;
}

export const toolCards: ToolCard[] = [
  {
    id: "headshot",
    title: "AI Headshot Generator",
    description: "Create professional corporate portraits instantly.",
    before: "linear-gradient(135deg, #fcd9b8 0%, #d98d5a 100%)",
    after: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
  },
  {
    id: "faceswap",
    title: "Face Swap",
    description: "Seamlessly replace faces in any image.",
    before: "linear-gradient(135deg, #d8c3a5 0%, #a07d5a 100%)",
    after: "linear-gradient(135deg, #f2d3c2 0%, #c98a6d 100%)",
  },
  {
    id: "upscale",
    title: "Upscale",
    description: "Enhance details and resolution up to 4k.",
    before: "linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)",
    after: "linear-gradient(135deg, #a7f3d0 0%, #34d399 100%)",
  },
  {
    id: "bg-remover",
    title: "Background Remover",
    description: "Cleanly isolate subjects from backdrops.",
    before: "linear-gradient(135deg, #fecaca 0%, #ef4444 100%)",
    after: "",
    afterCheckerboard: true,
  },
];

export interface RecentProject {
  id: string;
  date: string;
  title: string;
  unfinished?: boolean;
}

export const recentProjects: RecentProject[] = [
  { id: "p1", date: "14/07/2026", title: "Professional Headshots", unfinished: true },
  { id: "p2", date: "14/07/2026", title: "Wuthering Heights Wallpaper" },
  { id: "p3", date: "14/07/2026", title: "Wuthering Heights Wallpaper" },
  { id: "p4", date: "14/07/2026", title: "Face Swap - Rory Gilmore" },
];
