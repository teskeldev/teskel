"use client";

import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { ragSources, RagSource } from "@/lib/mock-data";
import { Database } from "lucide-react";

export default function RagShield() {
  const columns = [
    {
      header: "Source Name",
      accessorKey: "name",
      cell: (source: RagSource) => (
        <div className="font-medium text-ink-900">{source.name}</div>
      ),
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: (source: RagSource) => (
        <span className="text-ink-500 font-mono text-xs">{source.type}</span>
      ),
    },
    {
      header: "Trust Score",
      accessorKey: "trustScore",
      cell: (source: RagSource) => {
        let color = "text-emerald-400";
        if (source.trustScore < 50) color = "text-rose-400";
        else if (source.trustScore < 80) color = "text-amber-400";

        return <span className={`font-bold ${color}`}>{source.trustScore}/100</span>;
      },
    },
    {
      header: "Chunks",
      accessorKey: "chunks",
      className: "text-right",
      cell: (source: RagSource) => (
        <span className="text-ink-700">{source.chunks.toLocaleString()}</span>
      ),
    },
    {
      header: "Injections Blocked",
      accessorKey: "indirectInjections",
      className: "text-right",
      cell: (source: RagSource) => (
        <span className={source.indirectInjections > 0 ? "text-amber-400 font-medium" : "text-ink-500"}>
          {source.indirectInjections}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (source: RagSource) => <StatusBadge status={source.status} />,
    },
    {
      header: "Last Scanned",
      accessorKey: "lastScanned",
      className: "text-right text-ink-500 text-sm",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="RAG Shield" 
        description="Protect your retrieval-augmented generation from indirect prompt injections and poisoned data."
      >
        <button className="flex items-center gap-2 rounded-lg border border-black/5 bg-white shadow-sm px-4 py-2 text-sm font-medium text-ink-700 hover:bg-black/5 hover:text-ink-900 transition-colors">
          <Database className="h-4 w-4" />
          Connect Source
        </button>
      </PageHeader>

      <FiltersBar searchPlaceholder="Search RAG sources..." />

      <SimpleTable
        data={ragSources}
        columns={columns}
        keyExtractor={(s) => s.id}
      />
    </div>
  );
}
