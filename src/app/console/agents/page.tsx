"use client";

import { useState, useEffect } from "react";
import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { Plus, Github } from "lucide-react";
import { useRouter } from "next/navigation";
import { getAgents } from "@/app/actions";

export default function AgentRegistry() {
  const router = useRouter();
  const [dbAgents, setDbAgents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAgents().then(data => {
      setDbAgents(data);
      setIsLoading(false);
    });
  }, []);

  const columns = [
    {
      header: "Agent",
      accessorKey: "name",
      cell: (agent: any) => (
        <div>
          <div className="font-medium text-ink-900">{agent.name}</div>
          <div className="text-xs text-ink-500 mt-0.5 max-w-[200px] truncate">{agent.description}</div>
        </div>
      ),
    },
    {
      header: "Environment",
      accessorKey: "environment",
      cell: (agent: any) => (
        <span className="text-ink-700 font-mono text-xs uppercase bg-black/5 px-2 py-0.5 rounded">
          {agent.environment}
        </span>
      ),
    },
    {
      header: "Owner",
      accessorKey: "owner",
      cell: (agent: any) => (
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-ink-800 border border-white/10 shrink-0">
            <span className="text-[10px] font-medium text-ink-900">{agent.ownerAvatar}</span>
          </div>
          <span className="text-ink-700 text-sm">{agent.owner.split(" ")[0]}</span>
        </div>
      ),
    },
    {
      header: "Model",
      accessorKey: "model",
      cell: (agent: any) => (
        <span className="text-ink-700 text-sm font-mono bg-black/5 px-2 py-0.5 rounded">
          {agent.model}
        </span>
      ),
    },
    {
      header: "Tools",
      accessorKey: "tools",
      cell: (agent: any) => (
        <span className="text-ink-500 text-sm">
          {agent.tools.length} connected
        </span>
      ),
    },
    {
      header: "Score",
      accessorKey: "securityScore",
      cell: (agent: any) => {
        let color = "text-emerald-400";
        if (agent.securityScore < 75) color = "text-rose-400";
        else if (agent.securityScore < 90) color = "text-amber-400";

        return (
          <div className="flex items-center gap-2">
            <span className={`font-mono font-medium ${color}`}>{agent.securityScore}</span>
            <div className="w-12 h-1.5 bg-ink-800 rounded-full overflow-hidden">
              <div 
                className={`h-full ${color.replace("text", "bg")}`} 
                style={{ width: `${agent.securityScore}%` }}
              />
            </div>
          </div>
        );
      },
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (agent: any) => <StatusBadge status={agent.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Agent Registry" 
        description="Manage, secure, and monitor your AI agents."
      >
        <button className="flex items-center gap-2 rounded-lg border border-black/5 bg-white shadow-sm px-4 py-2 text-sm font-medium text-ink-700 hover:bg-black/5 hover:text-ink-900 transition-colors">
          <Github className="h-4 w-4" />
          Import
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-ink-900 hover:bg-primary-hover shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors">
          <Plus className="h-4 w-4" />
          Create Agent
        </button>
      </PageHeader>

      <FiltersBar searchPlaceholder="Search agents by name, model, or owner..." />

      <SimpleTable
        data={isLoading ? [] : dbAgents}
        columns={columns}
        keyExtractor={(agent) => agent.id}
        onRowClick={(agent) => router.push(`/console/agents/${agent.id}`)}
      />
    </div>
  );
}
