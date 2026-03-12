import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  LayoutGrid,
  Building, 
  Bed, 
  Activity, 
  CheckSquare, 
  ClipboardCheck, 
  Wrench, 
  Users, 
  Package, 
  FileDown 
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Room Board", href: "/room-board", icon: LayoutGrid },
  { name: "Properties", href: "/properties", icon: Building },
  { name: "Rooms", href: "/rooms", icon: Bed },
  { name: "Live Status", href: "/live-status", icon: Activity },
  { name: "HK Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Inspections", href: "/inspections", icon: ClipboardCheck },
  { name: "Assets & Issues", href: "/issues", icon: Wrench },
  { name: "Staff Shifts", href: "/shifts", icon: Users },
  { name: "Inventory Par", href: "/inventory", icon: Package },
  { name: "Import/Export", href: "/import-export", icon: FileDown },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border hidden md:flex flex-col h-full">
      <div className="h-14 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 text-primary">
          <Activity className="h-6 w-6" />
          <span className="font-bold text-lg tracking-tight text-sidebar-foreground">HKops</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-3 mb-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
            Operations
          </p>
          <nav className="space-y-1">
            {NAV_ITEMS.slice(0, 8).map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </a>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="px-3 mt-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
            Management
          </p>
          <nav className="space-y-1">
            {NAV_ITEMS.slice(8).map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </a>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">Jane Doe</p>
            <p className="text-xs text-muted-foreground truncate">Operations Mgr</p>
          </div>
        </div>
      </div>
    </div>
  );
}