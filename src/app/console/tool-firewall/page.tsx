"use client";

import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { toolEntries, ToolEntry } from "@/lib/mock-data";
import { Plus, ShieldAlert } from "lucide-react";

export default function ToolFirewall() {
  const columns = [
    {
      header: "Tool Name",
      accessorKey: "name",
      cell: (tool: ToolEntry) => (
        <div>
          <div className="font-mono text-sm text-ink-900 bg-black/5 px-2 py-0.5 rounded border border-black/5 w-fit">
            {tool.name}
          </div>
          <div className="text-xs text-ink-500 mt-1 max-w-[250px] truncate">{tool.description}</div>
        </div>
      ),
    },
    {
      header: "Risk Score",
      accessorKey: "riskScore",
      cell: (tool: ToolEntry) => {
        let color = "text-emerald-400";
        if (tool.riskScore >= 8) color = "text-rose-400";
        else if (tool.riskScore >= 5) color = "text-amber-400";

        return (
          <div className={`flex items-center gap-1.5 font-bold ${color}`}>
            <span>{tool.riskScore}/10</span>
            {tool.riskScore >= 8 && <ShieldAlert className="h-3 w-3" />}
          </div>
        );
      },
    },
    {
      header: "Policy",
      accessorKey: "policy",
      cell: (tool: ToolEntry) => (
        <span className="text-ink-700 text-sm">{tool.policy}</span>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (tool: ToolEntry) => <StatusBadge status={tool.status} />,
    },
    {
      header: "Calls (30d)",
      accessorKey: "callCount",
      className: "text-right",
      cell: (tool: ToolEntry) => (
        <div>
          <div className="text-ink-700">{tool.callCount.toLocaleString()}</div>
          <div className="text-[10px] text-ink-500 mt-0.5">Last: {tool.lastCalled}</div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Tool Firewall" 
        description="Govern which tools AI agents can use and enforce approval workflows for dangerous operations."
      >
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-ink-900 hover:bg-primary-hover shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors">
          <Plus className="h-4 w-4" />
          Register Tool
        </button>
      </PageHeader>

      <FiltersBar searchPlaceholder="Search registered tools..." />

      <SimpleTable
        data={toolEntries}
        columns={columns}
        keyExtractor={(t) => t.id}
      />
    </div>
  );
}
