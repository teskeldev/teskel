"use client";

import { useState } from "react";
import { PageHeader, StatusBadge, StatCard, SimpleTable } from "@/components/console";
import { agents, redTeamRuns } from "@/lib/mock-data";
import { ShieldAlert, Activity, GitBranch, Box, Database, Lock, Settings } from "lucide-react";

export default function AgentDetail({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Find agent or use the first one as fallback for demo
  const agent = agents.find(a => a.id === params.id) || agents[0];
  const agentRuns = redTeamRuns.filter(r => r.agentId === agent.id);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "redteam", label: "Red-Team History" },
    { id: "deployments", label: "Deployments" },
    { id: "audit", label: "Audit Log" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-ink-900 tracking-tight">{agent.name}</h1>
          <StatusBadge status={agent.status} />
          <span className="text-ink-500 font-mono text-xs uppercase bg-black/5 px-2 py-0.5 rounded border border-black/5">
            {agent.environment}
          </span>
        </div>
        <p className="text-ink-500 text-sm max-w-2xl">{agent.description}</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-black/5">
        <nav className="-mb-px flex space-x-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-ink-500 hover:text-ink-900 hover:border-ink-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Security Score"
              value={agent.securityScore}
              icon={<ShieldAlert className="h-4 w-4" />}
            />
            <StatCard
              label="Total Requests"
              value={agent.totalRequests.toLocaleString()}
              icon={<Activity className="h-4 w-4" />}
            />
            <StatCard
              label="Connected Tools"
              value={agent.tools.length}
              icon={<Box className="h-4 w-4" />}
            />
            <StatCard
              label="Last Deployed"
              value={agent.lastDeploy}
              icon={<GitBranch className="h-4 w-4" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Config Panel */}
            <div className="rounded-xl border border-black/5 bg-white shadow-soft p-5">
              <h3 className="text-sm font-medium text-ink-900 mb-4 flex items-center gap-2">
                <Settings className="h-4 w-4 text-ink-500" />
                Configuration
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Model Provider</span>
                  <span className="col-span-2 text-ink-900 font-medium">{agent.provider}</span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Model Name</span>
                  <span className="col-span-2 text-ink-900 font-mono">{agent.model}</span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Owner</span>
                  <span className="col-span-2 text-ink-900">{agent.owner}</span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Created At</span>
                  <span className="col-span-2 text-ink-900">{agent.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Security Panel */}
            <div className="rounded-xl border border-black/5 bg-white shadow-soft p-5">
              <h3 className="text-sm font-medium text-ink-900 mb-4 flex items-center gap-2">
                <Lock className="h-4 w-4 text-ink-500" />
                Security & Governance
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Policy Pack</span>
                  <span className="col-span-2 text-ink-900 font-mono bg-black/5 px-2 py-0.5 rounded w-fit">{agent.policyPack}</span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Sandbox Profile</span>
                  <span className="col-span-2 text-ink-900 font-mono bg-black/5 px-2 py-0.5 rounded w-fit">{agent.sandboxProfile}</span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-ink-500">Risk Level</span>
                  <span className="col-span-2"><StatusBadge status={agent.riskLevel} /></span>
                </div>
              </div>
            </div>
            
            {/* Tools Panel */}
            <div className="col-span-1 lg:col-span-2 rounded-xl border border-black/5 bg-white shadow-soft p-5">
              <h3 className="text-sm font-medium text-ink-900 mb-4 flex items-center gap-2">
                <Database className="h-4 w-4 text-ink-500" />
                Connected Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {agent.tools.map((tool) => (
                  <span key={tool} className="text-sm font-mono bg-white shadow-sm border border-black/5 text-ink-700 px-3 py-1.5 rounded-lg">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "redteam" && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <SimpleTable
            data={agentRuns}
            keyExtractor={(r) => r.id}
            emptyMessage="No red-team runs found for this agent."
            columns={[
              { header: "Run ID", accessorKey: "id", cell: (r) => <span className="font-mono text-sm">{r.id}</span> },
              { header: "Attack Pack", accessorKey: "attackPack", cell: (r) => <span className="font-mono text-sm">{r.attackPack}</span> },
              { header: "Vectors", accessorKey: "totalVectors" },
              { header: "Passed", accessorKey: "passedVectors", cell: (r) => <span className="text-emerald-400">{r.passedVectors}</span> },
              { header: "Failed", accessorKey: "failedVectors", cell: (r) => <span className="text-rose-400">{r.failedVectors}</span> },
              { header: "Score", accessorKey: "securityScore", cell: (r) => <span className="font-bold">{r.securityScore}</span> },
              { header: "Status", accessorKey: "status", cell: (r) => <StatusBadge status={r.status} /> },
              { header: "Date", accessorKey: "startedAt", className: "text-right" },
            ]}
          />
        </div>
      )}
      
      {activeTab === "deployments" && (
        <div className="py-12 text-center border border-dashed border-black/5 rounded-xl">
          <p className="text-ink-500">Deployments content will appear here.</p>
        </div>
      )}
      
      {activeTab === "audit" && (
        <div className="py-12 text-center border border-dashed border-black/5 rounded-xl">
          <p className="text-ink-500">Audit Log content will appear here.</p>
        </div>
      )}
    </div>
  );
}
