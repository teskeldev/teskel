"use client";

import { useState, useEffect } from "react";
import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { getGatewayLogs } from "@/app/actions";
import { Activity, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function ObservabilityPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getGatewayLogs().then(data => {
      setLogs(data);
      setIsLoading(false);
    });
  }, []);

  const columns = [
    {
      header: "Timestamp",
      accessorKey: "createdAt",
      cell: (log: any) => (
        <span className="text-ink-600 text-sm">
          {new Date(log.createdAt).toLocaleString()}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (log: any) => (
        <div className="flex items-center gap-2">
          {log.status === "blocked" ? (
            <ShieldAlert className="h-4 w-4 text-rose-500" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          )}
          <span className="text-sm capitalize font-medium text-ink-900">
            {log.status}
          </span>
        </div>
      ),
    },
    {
      header: "Provider & Model",
      accessorKey: "model",
      cell: (log: any) => (
        <div className="flex flex-col">
          <span className="font-medium text-ink-900">{log.provider || "Simulated"}</span>
          <span className="text-xs font-mono bg-black/5 px-1 py-0.5 rounded w-fit mt-1">
            {log.model || "auto"}
          </span>
        </div>
      ),
    },
    {
      header: "Latency",
      accessorKey: "latencyMs",
      cell: (log: any) => (
        <span className="text-ink-600 text-sm font-mono">
          {log.latencyMs ? `${log.latencyMs}ms` : "-"}
        </span>
      ),
    },
    {
      header: "Tokens (In/Out)",
      accessorKey: "tokens",
      cell: (log: any) => (
        <span className="text-ink-600 text-sm font-mono">
          {log.promptTokens || 0} / {log.completionTokens || 0}
        </span>
      ),
    },
    {
      header: "Risk Score",
      accessorKey: "riskScore",
      cell: (log: any) => {
        let color = "text-emerald-500";
        if (log.riskScore > 80) color = "text-rose-500";
        else if (log.riskScore > 50) color = "text-amber-500";

        return (
          <span className={`text-sm font-bold ${color}`}>
            {log.riskScore || 0}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Observability Logs" 
        description="End-to-end tracing and monitoring for all AI traffic passing through the gateway."
      />
      <FiltersBar searchPlaceholder="Search logs by request ID, model, or provider..." />
      <SimpleTable
        data={isLoading ? [] : logs}
        columns={columns}
        keyExtractor={(log) => log.id}
      />
    </div>
  );
}
