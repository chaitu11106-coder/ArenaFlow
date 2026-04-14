import { LandingHero } from "@/components/arena/LandingHero";
import { BottomNav } from "@/components/ui/bottom-nav";
import { 
  Home, 
  User, 
  Settings, 
  LayoutDashboard, 
  Map as MapIcon 
} from "lucide-react";

export default function Page() {
  const links = [
    {
      title: "Home",
      icon: <Home className="h-full w-full text-white" />,
      href: "/",
    },
    {
      title: "Attendee Dashboard",
      icon: <User className="h-full w-full text-white" />,
      href: "/attendee",
    },
    {
      title: "Venue Map",
      icon: <MapIcon className="h-full w-full text-white" />,
      href: "/attendee#map",
    },
    {
      title: "Operator Command",
      icon: <LayoutDashboard className="h-full w-full text-white" />,
      href: "/operator",
    },
    {
      title: "Settings",
      icon: <Settings className="h-full w-full text-white" />,
      href: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-arena-dark">
      <LandingHero />
      
      <div className="fixed bottom-10 inset-x-0 z-50 flex justify-center">
        <BottomNav items={links} />
      </div>
    </div>
  );
}
