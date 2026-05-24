"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/console";
import { getPolicies, togglePolicy, createPolicy } from "@/app/actions";
import { Shield, FileText, Lock, Plus, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [newPol, setNewPol] = useState({ name: "", type: "rag_shield", action: "block", condition: "" });

  const loadPolicies = async () => {
    setIsLoading(true);
    const data = await getPolicies();
    setPolicies(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const handleToggle = async (id: string, current: boolean) => {
    await togglePolicy(id, !current);
    loadPolicies();
  };

  const handleCreate = async () => {
    await createPolicy({
      name: newPol.name,
      type: newPol.type,
      action: newPol.action,
      conditions: { keyword: newPol.condition }
    });
    setShowNew(false);
    loadPolicies();
  };

  const icons: Record<string, any> = {
    rag_shield: FileText,
    tool_firewall: Lock,
    dlp: Shield
  };

  const colors: Record<string, string> = {
    rag_shield: "text-blue-500 bg-blue-500/10",
    tool_firewall: "text-amber-500 bg-amber-500/10",
    dlp: "text-emerald-500 bg-emerald-500/10"
  };

  const labels: Record<string, string> = {
    rag_shield: "RAG Shield",
    tool_firewall: "Tool Firewall",
    dlp: "DLP Policy"
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader 
        title="Security Policy Packs" 
        description="Enforce enterprise-grade security rules across all your AI agents."
      >
        <button 
          onClick={() => setShowNew(true)}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-ink-900 hover:bg-primary-hover shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create Policy
        </button>
      </PageHeader>

      {showNew && (
        <div className="p-5 border border-black/5 bg-white rounded-xl shadow-sm space-y-4">
          <h3 className="font-medium text-ink-900 border-b border-black/5 pb-2">New Policy Definition</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-ink-500 mb-1">Policy Name</label>
              <input 
                value={newPol.name} onChange={(e) => setNewPol({...newPol, name: e.target.value})}
                className="w-full border border-black/10 rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                placeholder="e.g. Block Finance API"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-500 mb-1">Protection Layer</label>
              <select 
                value={newPol.type} onChange={(e) => setNewPol({...newPol, type: e.target.value})}
                className="w-full border border-black/10 rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
              >
                <option value="rag_shield">RAG Shield (Indirect Prompt Injection)</option>
                <option value="tool_firewall">Agentic Tool Firewall (RBAC)</option>
                <option value="dlp">DLP (Data Loss Prevention)</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-ink-500 mb-1">
                {newPol.type === 'tool_firewall' ? 'Tool Name to Block' : 'Trigger Condition / Keyword'}
              </label>
              <input 
                value={newPol.condition} onChange={(e) => setNewPol({...newPol, condition: e.target.value})}
                className="w-full border border-black/10 rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                placeholder={newPol.type === 'tool_firewall' ? "e.g. delete_database" : "e.g. Project Phoenix"}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setShowNew(false)} className="px-4 py-2 text-sm text-ink-500 hover:text-ink-900">Cancel</button>
            <button onClick={handleCreate} disabled={!newPol.name || !newPol.condition} className="px-4 py-2 text-sm bg-ink-900 text-white rounded-lg hover:bg-ink-800 disabled:opacity-50">Save Policy</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {policies.map(pol => {
          const Icon = icons[pol.type] || Shield;
          const conditions = pol.conditions ? JSON.parse(pol.conditions) : {};

          return (
            <div key={pol.id} className={cn("flex flex-col border rounded-xl p-5 transition-colors relative overflow-hidden", pol.enabled ? "bg-white border-black/5 shadow-sm" : "bg-ink-50/50 border-black/5 opacity-70")}>
              {/* Active indicator strip */}
              <div className={cn("absolute left-0 top-0 bottom-0 w-1", pol.enabled ? "bg-emerald-500" : "bg-ink-300")} />
              
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-2 rounded-lg", colors[pol.type])}>
                  <Icon className="h-5 w-5" />
                </div>
                <button onClick={() => handleToggle(pol.id, pol.enabled)} className="text-ink-400 hover:text-ink-900 transition-colors">
                  {pol.enabled ? <ToggleRight className="h-6 w-6 text-emerald-500" /> : <ToggleLeft className="h-6 w-6" />}
                </button>
              </div>
              
              <h3 className="font-semibold text-ink-900 truncate">{pol.name}</h3>
              <p className="text-xs text-ink-500 mt-1">{labels[pol.type]}</p>
              
              <div className="mt-4 pt-4 border-t border-black/5 flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-ink-500">Action:</span>
                  <span className="font-medium text-rose-500 capitalize">{pol.action}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-ink-500">Target:</span>
                  <span className="font-mono bg-black/5 px-1 rounded truncate max-w-[120px]">{conditions.keyword || "*"}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {!isLoading && policies.length === 0 && (
        <div className="text-center p-12 border border-dashed border-black/10 rounded-xl">
          <Shield className="h-10 w-10 text-ink-300 mx-auto mb-3" />
          <h3 className="text-ink-900 font-medium">No Policies Configured</h3>
          <p className="text-sm text-ink-500 mt-1">Create your first policy to protect your agents.</p>
        </div>
      )}
    </div>
  );
}
