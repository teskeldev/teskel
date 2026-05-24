"use client";

import { useState, useEffect } from "react";
import { PageHeader, SimpleTable } from "@/components/console";
import { getApiKeys, createApiKey, deleteApiKey } from "@/app/actions";
import { Plus, Key, Trash2, Copy, Check } from "lucide-react";

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newKeyName, setNewKeyName] = useState("");
  const [showNewKey, setShowNewKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const loadKeys = async () => {
    setIsLoading(true);
    const data = await getApiKeys();
    setKeys(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadKeys();
  }, []);

  const handleCreate = async () => {
    if (!newKeyName) return;
    const key = await createApiKey(newKeyName);
    setShowNewKey(key);
    setNewKeyName("");
    loadKeys();
  };

  const handleDelete = async (id: string) => {
    await deleteApiKey(id);
    loadKeys();
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const columns = [
    {
      header: "Name",
      accessorKey: "name",
      cell: (key: any) => (
        <div className="flex items-center gap-2">
          <Key className="h-4 w-4 text-ink-500" />
          <span className="font-medium text-ink-900">{key.name}</span>
        </div>
      ),
    },
    {
      header: "Key",
      accessorKey: "hashedKey",
      cell: (key: any) => (
        <span className="font-mono text-ink-500 bg-black/5 px-2 py-1 rounded text-xs">
          {key.hashedKey.substring(0, 8)}...{key.hashedKey.substring(key.hashedKey.length - 4)}
        </span>
      ),
    },
    {
      header: "Created",
      accessorKey: "createdAt",
      cell: (key: any) => (
        <span className="text-ink-500 text-sm">{new Date(key.createdAt).toLocaleDateString()}</span>
      ),
    },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (key: any) => (
        <button 
          onClick={() => handleDelete(key.id)}
          className="p-2 text-ink-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader 
        title="API Keys" 
        description="Manage keys used to authenticate your applications with Teskel Gateway."
      />

      {showNewKey && (
        <div className="p-5 border border-emerald-500/30 bg-emerald-50/50 rounded-xl space-y-3">
          <h3 className="text-emerald-800 font-medium">Your New API Key</h3>
          <p className="text-sm text-emerald-700">Please copy this key now. For security reasons, you will not be able to see it again.</p>
          <div className="flex items-center gap-2 bg-white border border-emerald-200 p-2 rounded-lg">
            <code className="flex-1 font-mono text-sm text-ink-900 px-2">{showNewKey}</code>
            <button 
              onClick={() => handleCopy(showNewKey)}
              className="p-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded transition-colors"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <button 
            onClick={() => setShowNewKey(null)}
            className="text-sm text-emerald-700 font-medium hover:underline pt-2"
          >
            I have copied my key
          </button>
        </div>
      )}

      <div className="flex items-end gap-4 p-5 border border-black/5 rounded-xl bg-white shadow-sm">
        <div className="flex-1 space-y-1">
          <label className="text-sm font-medium text-ink-700">Create New Key</label>
          <input 
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            placeholder="e.g. Production Environment"
            className="w-full border border-black/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <button 
          onClick={handleCreate}
          disabled={!newKeyName}
          className="flex items-center gap-2 bg-ink-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-ink-800 disabled:opacity-50 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Generate Key
        </button>
      </div>

      <div className="border border-black/5 rounded-xl bg-white shadow-sm overflow-hidden">
        <SimpleTable
          data={isLoading ? [] : keys}
          columns={columns}
          keyExtractor={(key) => key.id}
        />
      </div>
    </div>
  );
}
