"use client";

import { PageHeader } from "@/components/console";
import { billingUsage } from "@/lib/mock-data";
import { CreditCard, Download } from "lucide-react";

export default function Billing() {
  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader 
        title="Billing & Usage" 
        description="Manage your subscription and monitor platform usage."
      />

      {/* Current Plan */}
      <div className="rounded-xl border border-primary/30 bg-white shadow-soft p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold text-ink-900">{billingUsage.plan} Plan</h2>
            <span className="bg-primary/20 text-primary-hover px-2 py-0.5 rounded text-xs font-medium border border-primary/20">Current</span>
          </div>
          <p className="text-ink-500 text-sm">{billingUsage.period}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-ink-900">{billingUsage.price}</div>
            <div className="text-xs text-ink-500">Billed monthly</div>
          </div>
          <button className="rounded-lg bg-black/5 border border-black/5 px-4 py-2 text-sm font-medium text-ink-900 hover:bg-white/10 transition-colors">
            Manage Plan
          </button>
        </div>
      </div>

      {/* Usage Meters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <h3 className="text-lg font-medium text-ink-900 col-span-full">Current Usage</h3>
        
        <UsageMeter 
          label="Gateway Requests" 
          used={billingUsage.gatewayRequests.used} 
          limit={billingUsage.gatewayRequests.limit} 
        />
        <UsageMeter 
          label="Red-Team Vectors" 
          used={billingUsage.redTeamVectors.used} 
          limit={billingUsage.redTeamVectors.limit} 
        />
        <UsageMeter 
          label="Sandbox Minutes" 
          used={billingUsage.sandboxMinutes.used} 
          limit={billingUsage.sandboxMinutes.limit} 
        />
        
        <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-medium text-ink-700">Log Retention</span>
            <span className="text-sm text-ink-500 font-mono">{billingUsage.logRetentionDays} Days</span>
          </div>
          <div className="h-2 w-full bg-ink-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[100%]" />
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="mt-12">
        <h3 className="text-lg font-medium text-ink-900 mb-4">Invoice History</h3>
        <div className="rounded-xl border border-black/5 overflow-hidden bg-white shadow-soft">
          <table className="w-full text-sm text-left">
            <thead className="bg-white shadow-sm text-ink-500 border-b border-black/5">
              <tr>
                <th className="px-4 py-3 font-medium">Invoice</th>
                <th className="px-4 py-3 font-medium">Period</th>
                <th className="px-4 py-3 font-medium text-right">Amount</th>
                <th className="px-4 py-3 font-medium text-right">Status</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800/50">
              {billingUsage.invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="px-4 py-3 text-ink-900 font-mono">{inv.id}</td>
                  <td className="px-4 py-3 text-ink-700">{inv.period}</td>
                  <td className="px-4 py-3 text-right text-ink-700">${inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      inv.status === 'paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {inv.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-ink-500 hover:text-ink-900 transition-colors p-1">
                      <Download className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

function UsageMeter({ label, used, limit }: { label: string, used: number, limit: number }) {
  const percent = Math.min(100, Math.round((used / limit) * 100));
  let color = "bg-primary";
  if (percent > 85) color = "bg-amber-500";
  if (percent > 95) color = "bg-rose-500";

  return (
    <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium text-ink-700">{label}</span>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-ink-900">{used.toLocaleString()}</span>
          <span className="text-sm text-ink-500">/ {limit.toLocaleString()}</span>
        </div>
      </div>
      <div className="h-2 w-full bg-ink-800 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
