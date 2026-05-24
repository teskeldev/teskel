"use client";

import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { gatewayLogs, GatewayLog } from "@/lib/mock-data";
import { Download, Fingerprint } from "lucide-react";

export default function GatewayLogs() {
  const columns = [
    {
      header: "Time",
      accessorKey: "time",
      cell: (log: GatewayLog) => (
        <span className="font-mono text-xs text-ink-500">{log.time}</span>
      ),
    },
    {
      header: "Agent",
      accessorKey: "agentName",
      cell: (log: GatewayLog) => (
        <span className="font-medium text-ink-900">{log.agentName}</span>
      ),
    },
    {
      header: "User",
      accessorKey: "userId",
      cell: (log: GatewayLog) => (
        <span className="text-ink-500 font-mono text-xs">{log.userId}</span>
      ),
    },
    {
      header: "Provider",
      accessorKey: "provider",
      cell: (log: GatewayLog) => (
        <span className="capitalize text-ink-700">{log.provider}</span>
      ),
    },
    {
      header: "Tokens",
      accessorKey: "totalTokens",
      className: "text-right",
      cell: (log: GatewayLog) => (
        <span className="text-ink-700 font-mono text-xs">{log.totalTokens}</span>
      ),
    },
    {
      header: "Latency",
      accessorKey: "latencyMs",
      className: "text-right",
      cell: (log: GatewayLog) => {
        let color = "text-ink-700";
        if (log.latencyMs > 800) color = "text-amber-400";
        if (log.latencyMs > 2000) color = "text-rose-400";
        return <span className={`font-mono text-xs ${color}`}>{log.latencyMs}ms</span>;
      },
    },
    {
      header: "PII",
      accessorKey: "piiDetected",
      cell: (log: GatewayLog) => (
        log.piiDetected ? (
          <div className="flex items-center gap-1 text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full w-fit">
            <Fingerprint className="h-3 w-3" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Detected</span>
          </div>
        ) : (
          <span className="text-ink-600 text-xs">—</span>
        )
      ),
    },
    {
      header: "Risk",
      accessorKey: "riskLevel",
      cell: (log: GatewayLog) => {
        let color = "bg-ink-800 text-ink-500";
        if (log.riskLevel === "critical") color = "bg-rose-500 text-ink-900";
        else if (log.riskLevel === "high") color = "bg-rose-500/20 text-rose-400 border border-rose-500/20";
        else if (log.riskLevel === "medium") color = "bg-amber-500/20 text-amber-400 border border-amber-500/20";
        
        return (
          <span className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${color}`}>
            {log.riskLevel}
          </span>
        );
      },
    },
    {
      header: "Action",
      accessorKey: "status",
      cell: (log: GatewayLog) => <StatusBadge status={log.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Gateway Logs" 
        description="Real-time observability and security tracing for all model requests."
      >
        <button className="flex items-center gap-2 rounded-lg border border-black/5 bg-white shadow-sm px-4 py-2 text-sm font-medium text-ink-700 hover:bg-black/5 hover:text-ink-900 transition-colors">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </PageHeader>

      <FiltersBar searchPlaceholder="Filter by prompt content, agent, or user ID..." />

      <SimpleTable
        data={gatewayLogs}
        columns={columns}
        keyExtractor={(log) => log.id}
      />
    </div>
  );
}
