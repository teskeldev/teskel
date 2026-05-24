"use client";

import { PageHeader } from "@/components/console";
import { Save } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader 
        title="Organization Settings" 
        description="Manage your team, API keys, and integrations."
      />

      <div className="space-y-8">
        
        {/* General */}
        <section>
          <h3 className="text-lg font-medium text-ink-900 mb-4">General Profile</h3>
          <div className="rounded-xl border border-black/5 bg-white shadow-soft p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Organization Name</label>
              <input type="text" defaultValue="Acme Corp" className="w-full sm:w-96 rounded-lg border border-black/5 bg-white shadow-sm px-3 py-2 text-ink-900 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Slug URL</label>
              <div className="flex items-center">
                <span className="px-3 py-2 bg-white shadow-sm border border-r-0 border-black/5 rounded-l-lg text-ink-500 text-sm">teskel.app/</span>
                <input type="text" defaultValue="acme-corp" className="w-full sm:w-64 rounded-r-lg border border-black/5 bg-white shadow-sm px-3 py-2 text-ink-900 focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
            </div>
            <button className="mt-2 flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-ink-900 hover:bg-primary-hover shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors">
              <Save className="h-4 w-4" />
              Save Changes
            </button>
          </div>
        </section>

        {/* API Keys */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-medium text-ink-900">API Keys</h3>
            <button className="text-sm text-primary hover:text-primary-hover font-medium">Create New Key</button>
          </div>
          <div className="rounded-xl border border-black/5 overflow-hidden bg-white shadow-soft">
            <table className="w-full text-sm text-left">
              <thead className="bg-white shadow-sm text-ink-500 border-b border-black/5">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Key Prefix</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-800/50">
                <tr>
                  <td className="px-4 py-3 text-ink-900">Production Gateway</td>
                  <td className="px-4 py-3 font-mono text-ink-500">tsk_live_a8x...</td>
                  <td className="px-4 py-3 text-ink-500">Sep 10, 2025</td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-rose-400 hover:text-rose-300 font-medium text-xs">Revoke</button>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-ink-900">Staging Token</td>
                  <td className="px-4 py-3 font-mono text-ink-500">tsk_test_c4f...</td>
                  <td className="px-4 py-3 text-ink-500">Oct 05, 2025</td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-rose-400 hover:text-rose-300 font-medium text-xs">Revoke</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Danger Zone */}
        <section>
          <h3 className="text-lg font-medium text-ink-900 mb-4">Danger Zone</h3>
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h4 className="text-ink-900 font-medium">Delete Organization</h4>
              <p className="text-ink-500 text-sm mt-1">Permanently delete this organization and all its agents, logs, and policies. This cannot be undone.</p>
            </div>
            <button className="shrink-0 rounded-lg bg-rose-500/20 border border-rose-500/50 px-4 py-2 text-sm font-medium text-rose-400 hover:bg-rose-500 hover:text-ink-900 transition-colors">
              Delete Organization
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
