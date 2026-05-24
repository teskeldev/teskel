"use client";

import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { incidents, Incident } from "@/lib/mock-data";

export default function IncidentsCenter() {
  const columns = [
    {
      header: "Incident",
      accessorKey: "title",
      cell: (inc: Incident) => (
        <div>
          <div className="font-medium text-ink-900">{inc.title}</div>
          <div className="text-xs text-ink-500 mt-0.5">{inc.id}</div>
        </div>
      ),
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: (inc: Incident) => (
        <span className="text-ink-700 font-medium">{inc.type}</span>
      ),
    },
    {
      header: "Agent",
      accessorKey: "agentName",
      cell: (inc: Incident) => (
        <span className="font-mono text-xs text-ink-700 bg-black/5 px-2 py-0.5 rounded border border-black/5">
          {inc.agentName}
        </span>
      ),
    },
    {
      header: "Severity",
      accessorKey: "severity",
      cell: (inc: Incident) => <StatusBadge status={inc.severity} />,
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (inc: Incident) => <StatusBadge status={inc.status} />,
    },
    {
      header: "Created",
      accessorKey: "createdAt",
      className: "text-right",
      cell: (inc: Incident) => (
        <span className="text-ink-500 text-sm">{inc.createdAt}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Incident Center" 
        description="Track and respond to security events, data leaks, and policy violations."
      />

      <FiltersBar searchPlaceholder="Search incidents by ID, type, or agent..." />

      <SimpleTable
        data={incidents}
        columns={columns}
        keyExtractor={(i) => i.id}
      />
    </div>
  );
}
