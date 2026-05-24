"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Siren, 
  Network, 
  Bot, 
  ShieldCheck, 
  Lock, 
  Fingerprint, 
  Activity, 
  FileText, 
  CreditCard, 
  Settings,
  ChevronDown,
  LogOut,
  Target,
  BookOpen,
  TerminalSquare,
  Key
} from "lucide-react";
import { Logo, LogoMark } from "@/components/Logo";
import { cn } from "@/lib/cn";

const navigation = [
  {
    group: "Overview",
    items: [
      { name: "Dashboard", href: "/console", icon: LayoutDashboard },
      { name: "Agent Registry", href: "/console/agents", icon: Bot },
      { name: "Observability", href: "/console/observability", icon: Activity },
      { name: "Policy Packs", href: "/console/policies", icon: ShieldAlert },
      { name: "Red-Team Scans", href: "/console/redteam", icon: Target },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "AI Gateway", href: "/console/gateway", icon: Network },
      { name: "Incidents", href: "/console/incidents", icon: Siren },
    ],
  },
  {
    group: "Governance",
    items: [
      { name: "Data Shield", href: "/console/data-shield", icon: Fingerprint },
      { name: "Tool Firewall", href: "/console/tool-firewall", icon: Lock },
      { name: "RAG Shield", href: "/console/rag-shield", icon: FileText },
    ],
  },
  {
    group: "Settings",
    items: [
      { name: "API Keys", href: "/console/settings/api-keys", icon: Key },
      { name: "Playground", href: "/console/playground", icon: TerminalSquare },
      { name: "Billing", href: "/console/billing", icon: CreditCard },
      { name: "Settings", href: "/console/settings", icon: Settings },
      { name: "Documentation", href: "/docs", icon: BookOpen },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-black/5 bg-white/70 backdrop-blur-md flex flex-col z-10">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-black/5">
        <Link href="/console" className="flex items-center gap-2">
          <Logo />
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        <nav className="space-y-6 px-3">
          {navigation.map((group) => (
            <div key={group.group}>
              <div className="px-3 mb-2 text-xs font-semibold text-ink-500 uppercase tracking-wider">
                {group.group}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || (item.href !== "/console" && pathname?.startsWith(item.href));
                  const Icon = item.icon;
                  
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-[15px] font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-ink-600 hover:text-ink-900 hover:bg-black/5"
                      )}
                    >
                      <Icon className={cn("w-4 h-4 shrink-0 transition-colors", isActive ? "text-primary" : "text-ink-400 group-hover:text-ink-600")} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer / User */}
      <div className="p-4 border-t border-black/5">
        <div className="space-y-1">
          <Link 
            href="/console/settings" 
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-[15px] font-medium text-ink-600 hover:text-ink-900 hover:bg-black/5 transition-colors"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-[15px] font-medium text-ink-600 hover:text-ink-900 hover:bg-black/5 transition-colors cursor-pointer">
            <LogOut className="h-4 w-4" />
            Logout
          </div>
        </div>
      </div>
    </aside>
  );
}
