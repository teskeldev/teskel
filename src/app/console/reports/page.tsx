"use client";

import { PageHeader } from "@/components/console";
import { FileText, Download, CheckCircle2, AlertTriangle, Shield } from "lucide-react";

export default function ComplianceReports() {
  const frameworks = [
    { name: "NIST AI RMF", status: "ready", coverage: "100%", updated: "Today" },
    { name: "OWASP GenAI Top 10", status: "ready", coverage: "100%", updated: "Today" },
    { name: "ISO/IEC 42001", status: "partial", coverage: "85%", updated: "2 days ago" },
    { name: "SOC 2 Type II", status: "ready", coverage: "100%", updated: "1 week ago" },
    { name: "EU AI Act", status: "partial", coverage: "70%", updated: "2 weeks ago" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Compliance & Reports" 
        description="Generate audit-ready reports mapped to global AI security frameworks."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Report Generator */}
        <div className="lg:col-span-2 rounded-xl border border-black/5 bg-white shadow-soft p-6">
          <h3 className="text-lg font-medium text-ink-900 mb-6">Generate New Report</h3>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">Scope</label>
                <select className="w-full bg-white shadow-sm border border-black/5 text-ink-900 text-sm rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-primary/50 outline-none">
                  <option>All Agents</option>
                  <option>customer-support</option>
                  <option>hr-assistant</option>
                  <option>finance-analyst</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">Date Range</label>
                <select className="w-full bg-white shadow-sm border border-black/5 text-ink-900 text-sm rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-primary/50 outline-none">
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>This Quarter</option>
                  <option>Year to Date</option>
                  <option>Custom Range...</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-700 mb-2">Compliance Framework Mapping</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["NIST AI RMF", "OWASP GenAI Top 10", "ISO/IEC 42001", "EU AI Act"].map((fw) => (
                  <label key={fw} className="flex items-center gap-3 p-3 rounded-lg border border-black/5 bg-white shadow-sm cursor-pointer hover:bg-black/5 transition-colors">
                    <input type="checkbox" defaultChecked={fw.includes("NIST") || fw.includes("OWASP")} className="h-4 w-4 rounded border-ink-700 bg-white shadow-sm text-primary focus:ring-primary/50 focus:ring-offset-ink-950" />
                    <span className="text-sm font-medium text-ink-900">{fw}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-black/5 flex justify-end">
              <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-ink-900 hover:bg-primary-hover shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors">
                <FileText className="h-4 w-4" />
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Framework Status */}
        <div className="rounded-xl border border-black/5 bg-white shadow-soft p-6">
          <h3 className="text-lg font-medium text-ink-900 mb-6">Framework Coverage</h3>
          <div className="space-y-4">
            {frameworks.map((fw) => (
              <div key={fw.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {fw.status === "ready" ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-ink-900">{fw.name}</div>
                    <div className="text-xs text-ink-500">Updated {fw.updated}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${fw.status === 'ready' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {fw.coverage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="lg:col-span-3 rounded-xl border border-black/5 bg-white shadow-soft p-6">
          <h3 className="text-lg font-medium text-ink-900 mb-4">Recent Reports</h3>
          <div className="border border-black/5 rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-white shadow-sm text-ink-500 border-b border-black/5">
                <tr>
                  <th className="px-4 py-3 font-medium">Report Name</th>
                  <th className="px-4 py-3 font-medium">Scope</th>
                  <th className="px-4 py-3 font-medium">Date Generated</th>
                  <th className="px-4 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-800/50">
                <tr>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-ink-500" />
                      <span className="font-medium text-ink-900">Q3 Security Audit (NIST + OWASP)</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-700">All Agents</td>
                  <td className="px-4 py-3 text-ink-500">Oct 01, 2025</td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-ink-500 hover:text-ink-900 transition-colors p-1">
                      <Download className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-ink-500" />
                      <span className="font-medium text-ink-900">Incident INC-001 Postmortem</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-700">customer-support</td>
                  <td className="px-4 py-3 text-ink-500">Sep 28, 2025</td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-ink-500 hover:text-ink-900 transition-colors p-1">
                      <Download className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
