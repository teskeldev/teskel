"use client";

import React from "react";
import { cn } from "@/lib/cn";
import { Search, Filter, MoreHorizontal, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { Badge } from "@/components/Badge";

// ── StatCard ───────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  inverseTrend?: boolean; // If true, "up" is bad (red), "down" is good (green)
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({ label, value, trend, trendValue, inverseTrend = false, icon, className }: StatCardProps) {
  const getTrendColor = () => {
    if (!trend || trend === "neutral") return "text-ink-500";
    if (trend === "up") return inverseTrend ? "text-rose-500" : "text-emerald-500";
    if (trend === "down") return inverseTrend ? "text-emerald-500" : "text-rose-500";
  };

  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;

  return (
    <div className={cn("rounded-2xl bg-white shadow-soft p-5 flex flex-col gap-3 transition-shadow hover:shadow-md", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink-500">{label}</span>
        {icon && <div className="text-ink-400">{icon}</div>}
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold text-ink-900 tracking-tight">{value}</span>
        {trend && trendValue && (
          <div className={cn("flex items-center gap-1 text-xs font-medium", getTrendColor())}>
            <TrendIcon className="h-3 w-3" />
            {trendValue}
          </div>
        )}
      </div>
    </div>
  );
}

// ── PageHeader ─────────────────────────────────────────────────

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode; // Actions (buttons, etc.)
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900 tracking-tight">{title}</h1>
        {description && <p className="text-ink-600 mt-1 text-sm">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
}

// ── StatusBadge ────────────────────────────────────────────────

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getColors = () => {
    switch (status.toLowerCase()) {
      case "deployed":
      case "completed":
      case "resolved":
      case "approved":
      case "allowed":
      case "patched":
      case "trusted":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      
      case "failed":
      case "blocked":
      case "critical":
      case "denied":
        return "bg-rose-50 text-rose-700 border-rose-200";
      
      case "testing":
      case "investigating":
      case "high":
      case "masked":
      case "review":
      case "approval_required":
      case "flagged":
      case "open":
        return "bg-amber-50 text-amber-700 border-amber-200";
      
      case "running":
      case "building":
      case "medium":
      case "contained":
        return "bg-blue-50 text-blue-700 border-blue-200";
      
      default: // draft, archived, low
        return "bg-ink-50 text-ink-600 border-ink-200";
    }
  };

  return (
    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize", getColors())}>
      {status.replace("_", " ")}
    </span>
  );
}

// ── SimpleTable (Fallback for data table) ──────────────────────

interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (item: T) => React.ReactNode;
  className?: string;
}

interface SimpleTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
}

export function SimpleTable<T>({ data, columns, keyExtractor, onRowClick, emptyMessage = "No data found." }: SimpleTableProps<T>) {
  return (
    <div className="w-full rounded-2xl bg-white shadow-soft overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th key={i} className={cn("px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-ink-500 whitespace-nowrap bg-transparent", col.className)}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.03]">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-12 text-center text-sm text-ink-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr 
                  key={keyExtractor(row)} 
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    "transition-colors hover:bg-black/[0.02]", 
                    onRowClick && "cursor-pointer"
                  )}
                >
                  {columns.map((col, i) => (
                    <td key={i} className={cn("px-5 py-4 text-sm text-ink-900 whitespace-nowrap", col.className)}>
                      {col.cell ? col.cell(row) : (row[col.accessorKey as keyof T] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── FiltersBar ─────────────────────────────────────────────────

interface FiltersBarProps {
  searchPlaceholder?: string;
}

export function FiltersBar({ searchPlaceholder = "Search..." }: FiltersBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-6">
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
        <input 
          type="text" 
          placeholder={searchPlaceholder}
          className="w-full rounded-xl bg-white shadow-sm pl-9 pr-4 py-2.5 text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all border border-transparent hover:border-black/5"
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <button className="flex items-center gap-2 rounded-xl bg-white shadow-sm px-4 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50 hover:text-ink-900 transition-colors border border-transparent hover:border-black/5">
          <Filter className="h-4 w-4" />
          Filters
        </button>
        <button className="flex items-center justify-center rounded-xl bg-white shadow-sm p-2.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900 transition-colors border border-transparent hover:border-black/5">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
