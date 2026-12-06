import { Leaf, Droplets, Hand, Sun, Zap, Users, Moon, Sparkles, Truck, Banknote, RefreshCw, MessageCircle } from "lucide-react";

const map = { Leaf, Droplets, Hand, Sun, Zap, Users, Moon, Sparkles, Truck, Banknote, RefreshCw, MessageCircle };

export default function Icon({ name, size = 28 }: { name: string; size?: number }) {
  const C = map[name as keyof typeof map] ?? Leaf;
  return <C size={size} />;
}
