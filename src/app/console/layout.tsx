import { Sidebar } from "@/components/console/Sidebar";
import { Topbar } from "@/components/console/Topbar";

export const metadata = {
  title: "Console | Teskel Enterprise",
  description: "Manage and secure your AI agents.",
};

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full brand-canvas text-ink-900 overflow-hidden selection:bg-primary/20">
      {/* Sidebar - fixed left */}
      <Sidebar />
      
      {/* Main content area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Topbar />
        
        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto relative">
          <div className="mx-auto max-w-7xl p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
