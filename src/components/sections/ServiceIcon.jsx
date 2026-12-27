import { Blocks, PanelsTopLeft, CloudCog, Sparkles, Cloud, Waypoints } from "lucide-react";

const icons = { Blocks, PanelsTopLeft, CloudCog, Sparkles, Cloud, Waypoints };

export default function ServiceIcon({ name }) {
  const Icon = icons[name];
  return <Icon size={23} strokeWidth={1.6} aria-hidden="true"/>;
}
