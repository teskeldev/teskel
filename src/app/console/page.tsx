"use client";

import { PageHeader, StatCard } from "@/components/console";
import { useState, useEffect } from "react";
import { getDashboardStats } from "@/app/actions";
import { 
  activityFeed,
  requestsOverTime,
  costByModel,
  attackTypeCounts,
  riskScoreOverTime,
  blockedVsAllowed,
} from "@/lib/mock-data";
import { Shield, ShieldAlert, Activity, Users, Clock, Terminal, ArrowUpRight, Zap, Network, ShieldCheck, AlertTriangle, Siren, Bot } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";
import { cn } from "@/lib/cn";

export default function DashboardOverview() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);

  if (!stats) return <div className="p-8 text-ink-500">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard Overview" 
        description="Your AI infrastructure security posture at a glance."
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Security Score"
          value={`${stats.securityScore}/100`}
          trend="up"
          trendValue="+2"
          inverseTrend={false}
          icon={<Shield className="h-4 w-4" />}
          className={cn(
            stats.securityScore > 90 ? "border-emerald-500/20" : 
            stats.securityScore > 75 ? "border-amber-500/20" : "border-rose-500/20"
          )}
        />
        <StatCard 
          title="Microservices Traffic" 
          value="1.2M Req" 
          trend="+12%" 
          icon={<Network className="h-4 w-4 text-primary" />} 
        />
        <StatCard 
          title="Active Agents" 
          value={stats.activeAgents.toString()} 
          trend="+2" 
          icon={<Users className="h-4 w-4 text-primary" />} 
        />
        <StatCard
          label="Blocked Attacks"
          value={stats.blockedAttacks}
          trend="up"
          trendValue="+18%"
          inverseTrend={false} // more blocks is good
          icon={<ShieldAlert className="h-4 w-4" />}
        />
        <StatCard
          label="PII Masked"
          value={stats.piiMasked.toLocaleString()}
          icon={<Fingerprint className="h-4 w-4" />}
        />
        <StatCard
          label="Critical Findings"
          value={stats.criticalFindings}
          trend="down"
          trendValue="-2"
          inverseTrend={true} // fewer criticals is good
          icon={<AlertTriangle className="h-4 w-4" />}
        />
        <StatCard
          label="Gateway Requests (24h)"
          value={stats.gatewayRequests.toLocaleString()}
          trend="up"
          trendValue="+5.2%"
          inverseTrend={false}
          icon={<Activity className="h-4 w-4" />}
        />
        <StatCard
          label="Monthly Cost"
          value={`$${stats.monthlyCost.toLocaleString()}`}
          trend="down"
          trendValue="-12%"
          inverseTrend={true}
          icon={<DollarSign className="h-4 w-4" />}
        />
        <StatCard
          label="Average Latency"
          value={`${stats.avgLatency}ms`}
          trend="up"
          trendValue="+14ms"
          inverseTrend={true}
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* Requests over time */}
        <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5">
          <h3 className="text-sm font-medium text-ink-700 mb-4">Requests Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={requestsOverTime} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#317CFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#317CFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#0000000a" vertical={false} />
                <XAxis dataKey="date" stroke="#00000040" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#00000040" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e5e9', boxShadow: '0 8px 24px -8px rgba(0,0,0,.12)', borderRadius: '8px' }}
                  itemStyle={{ color: '#0b0b0c' }}
                />
                <Area type="monotone" dataKey="value" stroke="#317CFF" strokeWidth={2} fillOpacity={1} fill="url(#colorReq)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost by Model */}
        <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5">
          <h3 className="text-sm font-medium text-ink-700 mb-4">Cost by Model (USD)</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={costByModel}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="cost"
                  nameKey="model"
                >
                  {costByModel.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e5e9', boxShadow: '0 8px 24px -8px rgba(0,0,0,.12)', borderRadius: '8px' }}
                  itemStyle={{ color: '#0b0b0c' }}
                  formatter={(value: number) => [`$${value}`, 'Cost']}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blocked vs Allowed */}
        <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5">
          <h3 className="text-sm font-medium text-ink-700 mb-4">Traffic Disposition</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={blockedVsAllowed} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#0000000a" vertical={false} />
                <XAxis dataKey="date" stroke="#00000040" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#00000040" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e5e9', boxShadow: '0 8px 24px -8px rgba(0,0,0,.12)', borderRadius: '8px' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Bar dataKey="allowed" stackId="a" fill="#10b981" />
                <Bar dataKey="blocked" stackId="a" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Score Trend */}
        <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5">
          <h3 className="text-sm font-medium text-ink-700 mb-4">Global Security Score Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskScoreOverTime} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#0000000a" vertical={false} />
                <XAxis dataKey="date" stroke="#00000040" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={[80, 100]} stroke="#00000040" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e5e9', boxShadow: '0 8px 24px -8px rgba(0,0,0,.12)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="rounded-xl border border-black/5 bg-white shadow-sm p-5 flex">
        <div className="flex-1 space-y-4">
          <h3 className="font-medium text-ink-900 border-b border-black/5 pb-2">Top Microservices (REST)</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-ink-600 font-mono">/api/users/login</span>
              <span className="font-medium">850k reqs</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-ink-600 font-mono">/api/payments/charge</span>
              <span className="font-medium">120k reqs</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-ink-600 font-mono">/api/products/search</span>
              <span className="font-medium">45k reqs</span>
            </div>
          </div>
        </div>
        <div className="w-px bg-black/5 mx-4 hidden md:block"></div>
        <div className="flex-1 space-y-4">
          <h3 className="text-sm font-medium text-ink-700 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {activityFeed.slice(0, 5).map((activity) => {
              const colors: Record<string, string> = {
                emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
                blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
                purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
              };
              
              return (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border", colors[activity.color])}>
                    {activity.icon === "shield" && <ShieldCheck className="h-4 w-4" />}
                    {activity.icon === "alert" && <AlertTriangle className="h-4 w-4" />}
                    {activity.icon === "deploy" && <Activity className="h-4 w-4" />}
                    {activity.icon === "policy" && <ShieldAlert className="h-4 w-4" />}
                    {activity.icon === "incident" && <Siren className="h-4 w-4" />}
                    {activity.icon === "agent" && <Bot className="h-4 w-4" />}
                    {activity.icon === "scan" && <Activity className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-ink-900">{activity.text}</p>
                    <p className="text-xs text-ink-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
