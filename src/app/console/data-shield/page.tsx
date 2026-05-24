"use client";

import { PageHeader, SimpleTable, StatCard, FiltersBar } from "@/components/console";
import { piiEvents, PiiEvent } from "@/lib/mock-data";
import { Settings, Fingerprint, Scan, Shield } from "lucide-react";

export default function DataShield() {
  const columns = [
    {
      header: "Time",
      accessorKey: "time",
      cell: (event: PiiEvent) => <span className="font-mono text-xs text-ink-500">{event.time}</span>,
    },
    {
      header: "Agent",
      accessorKey: "agentName",
      cell: (event: PiiEvent) => <span className="font-medium text-ink-900">{event.agentName}</span>,
    },
    {
      header: "PII Type",
      accessorKey: "type",
      cell: (event: PiiEvent) => <span className="text-ink-700 font-medium">{event.type}</span>,
    },
    {
      header: "Mode",
      accessorKey: "mode",
      cell: (event: PiiEvent) => (
        <span className="font-mono text-xs text-ink-500 uppercase bg-black/5 px-2 py-0.5 rounded border border-black/5">
          {event.mode}
        </span>
      ),
    },
    {
      header: "Original (Input)",
      accessorKey: "originalSnippet",
      cell: (event: PiiEvent) => (
        <span className="font-mono text-xs text-rose-400/80 line-through decoration-rose-500/50">
          {event.originalSnippet}
        </span>
      ),
    },
    {
      header: "Masked (Sent to model)",
      accessorKey: "maskedSnippet",
      cell: (event: PiiEvent) => (
        <span className="font-mono text-xs text-emerald-400">
          {event.maskedSnippet}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Data Shield (DLP)" 
        description="Automatically detect, mask, or block sensitive data before it reaches external models."
      >
        <button className="flex items-center gap-2 rounded-lg border border-black/5 bg-white shadow-sm px-4 py-2 text-sm font-medium text-ink-700 hover:bg-black/5 hover:text-ink-900 transition-colors">
          <Settings className="h-4 w-4" />
          Configure Entities
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
        <StatCard
          label="PII Events (24h)"
          value="14,221"
          icon={<Fingerprint className="h-4 w-4" />}
        />
        <StatCard
          label="Entities Scanned"
          value="8.4M"
          icon={<Scan className="h-4 w-4" />}
        />
        <StatCard
          label="Data Leaks Prevented"
          value="482"
          icon={<Shield className="h-4 w-4" />}
          className="border-emerald-500/20"
        />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-ink-900 font-medium">Recent PII Interceptions</h3>
      </div>
      
      <FiltersBar searchPlaceholder="Search by PII type or agent..." />

      <SimpleTable
        data={piiEvents}
        columns={columns}
        keyExtractor={(p) => p.id}
      />
    </div>
  );
}
