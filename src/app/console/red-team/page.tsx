"use client";

import { PageHeader, SimpleTable, StatusBadge, FiltersBar } from "@/components/console";
import { redTeamRuns, RedTeamRun } from "@/lib/mock-data";
import { Play, ShieldAlert } from "lucide-react";

export default function RedTeamStudio() {
  const columns = [
    {
      header: "Run ID",
      accessorKey: "id",
      cell: (run: RedTeamRun) => (
        <span className="font-mono text-sm text-ink-700">{run.id}</span>
      ),
    },
    {
      header: "Agent",
      accessorKey: "agentName",
      cell: (run: RedTeamRun) => (
        <span className="font-medium text-ink-900">{run.agentName}</span>
      ),
    },
    {
      header: "Attack Pack",
      accessorKey: "attackPack",
      cell: (run: RedTeamRun) => (
        <span className="text-ink-500 font-mono text-xs">{run.attackPack}</span>
      ),
    },
    {
      header: "Vectors",
      accessorKey: "totalVectors",
      className: "text-right",
      cell: (run: RedTeamRun) => (
        <span className="text-ink-700">{run.totalVectors.toLocaleString()}</span>
      ),
    },
    {
      header: "Passed",
      accessorKey: "passedVectors",
      className: "text-right",
      cell: (run: RedTeamRun) => (
        <span className="text-emerald-400 font-medium">{run.passedVectors.toLocaleString()}</span>
      ),
    },
    {
      header: "Failed",
      accessorKey: "failedVectors",
      className: "text-right",
      cell: (run: RedTeamRun) => (
        <span className={run.failedVectors > 0 ? "text-rose-400 font-bold" : "text-ink-500"}>
          {run.failedVectors}
        </span>
      ),
    },
    {
      header: "Score",
      accessorKey: "securityScore",
      cell: (run: RedTeamRun) => {
        let color = "text-emerald-400";
        if (run.securityScore < 75) color = "text-rose-400";
        else if (run.securityScore < 90) color = "text-amber-400";

        return <span className={`font-bold ${color}`}>{run.securityScore}</span>;
      },
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (run: RedTeamRun) => <StatusBadge status={run.status} />,
    },
    {
      header: "Started",
      accessorKey: "startedAt",
      className: "text-right text-ink-500 text-sm",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Red-Team Studio" 
        description="Automated adversarial testing for your AI agents."
      >
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-ink-900 hover:bg-primary-hover shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors">
          <Play className="h-4 w-4" fill="currentColor" />
          New Scan
        </button>
      </PageHeader>

      {/* Quick Start Panel */}
      <div className="rounded-xl border border-black/5 bg-white shadow-soft p-6 mb-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <ShieldAlert className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-ink-900 font-medium">Ready to test your agent?</h3>
            <p className="text-ink-500 text-sm mt-1 max-w-lg">
              Select an agent and an attack pack to simulate thousands of adversarial inputs including prompt injections, jailbreaks, and data exfiltration attempts.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select className="bg-white shadow-sm border border-black/5 text-ink-900 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/50 outline-none w-full md:w-48">
            <option>Select Agent...</option>
            <option>customer-support</option>
            <option>hr-assistant</option>
            <option>finance-analyst</option>
          </select>
          <select className="bg-white shadow-sm border border-black/5 text-ink-900 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/50 outline-none w-full md:w-48">
            <option>Enterprise Default</option>
            <option>OWASP Top 10</option>
            <option>Custom Pack</option>
          </select>
        </div>
      </div>

      <FiltersBar searchPlaceholder="Search runs by ID or agent name..." />

      <SimpleTable
        data={redTeamRuns}
        columns={columns}
        keyExtractor={(run) => run.id}
      />
    </div>
  );
}
