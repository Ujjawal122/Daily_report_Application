"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  Briefcase
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// --- Floating Icons Background (Same as previous pages) ---
const FloatingIcons = () => {
  const icons = [
    { Icon: LayoutDashboard, x: "10%", y: "15%", delay: 0 },
    { Icon: Users, x: "80%", y: "10%", delay: 2 },
    { Icon: FileText, x: "20%", y: "80%", delay: 4 },
    { Icon: Clock, x: "85%", y: "70%", delay: 1 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-slate-400/10"
          initial={{ x: item.x, y: item.y, opacity: 0 }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
          style={{ left: item.x, top: item.y }}
        >
          <item.Icon size={64} />
        </motion.div>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* MOCK DATA */
/* ------------------------------------------------------------------ */

const adminData = [
  { name: "Team A", reports: 45, tasks: 80 },
  { name: "Team B", reports: 30, tasks: 45 },
  { name: "Team C", reports: 60, tasks: 90 },
];

const teamHeadData = [
  { day: "Mon", completed: 4, pending: 2 },
  { day: "Tue", completed: 6, pending: 3 },
  { day: "Wed", completed: 8, pending: 1 },
  { day: "Thu", completed: 5, pending: 4 },
  { day: "Fri", completed: 9, pending: 0 },
];

const developerData = [
  { name: "Mon", hours: 6 },
  { name: "Tue", hours: 7.5 },
  { name: "Wed", hours: 8 },
  { name: "Thu", hours: 5.5 },
  { name: "Fri", hours: 7 },
];

const COLORS = ["#60a5fa", "#34d399", "#f472b6"]; // Brighter colors for dark mode

/* ------------------------------------------------------------------ */
/* DASHBOARD PAGE */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const [role, setRole] = useState<
    "COMPANY_ADMIN" | "TEAM_HEAD" | "DEVELOPER" | null
  >(null);
  const [loading, setLoading] = useState(true);

  /* ---------------- Fetch role from backend ---------------- */
  useEffect(() => {
    async function fetchMe() {
      try {
        const res = await axios.get("/api/auth/me", {
          withCredentials: true,
        });
        setRole(res.data.role);
      } catch (err) {
        console.error("Failed to load user role");
        // Fallback for demo if API fails
        setRole("COMPANY_ADMIN"); 
      } finally {
        setLoading(false);
      }
    }
    fetchMe();
  }, []);

  /* ---------------- Loading UI ---------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f1a30] text-slate-400">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"/>
        Loading dashboard...
      </div>
    );
  }

  if (!role) return null;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1c2c4c] to-[#0f1a30] text-white overflow-hidden p-6 md:p-8">
      {/* Background Layer */}
      <FloatingIcons />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3 text-white">
              <LayoutDashboard className="text-blue-400" />
              {role === "COMPANY_ADMIN"
                ? "Company Overview"
                : role === "TEAM_HEAD"
                ? "Team Performance"
                : "My Productivity"}
            </h1>
            <p className="text-slate-400 mt-1">
              Real-time insights based on your role
            </p>
          </div>

          <div className="self-start md:self-center bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full shadow-lg text-sm flex items-center gap-2">
            <span className="text-slate-300">Role:</span>
            <span className="font-semibold text-blue-300">
              {role.replace("_", " ")}
            </span>
          </div>
        </div>

        {/* Role Based Dashboards */}
        {role === "COMPANY_ADMIN" && <AdminCharts />}
        {role === "TEAM_HEAD" && <TeamHeadCharts />}
        {role === "DEVELOPER" && <DeveloperCharts />}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ADMIN DASHBOARD */
/* ------------------------------------------------------------------ */

function AdminCharts() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white">Team Productivity</CardTitle>
          <CardDescription className="text-slate-400">Tasks vs Reports</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer>
            <BarChart data={adminData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
              <Tooltip 
                 contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                 cursor={{fill: 'rgba(255,255,255,0.05)'}}
              />
              <Bar dataKey="tasks" fill="#60a5fa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="reports" fill="#34d399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white">User Distribution</CardTitle>
          <CardDescription className="text-slate-400">Role based usage</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={[
                  { name: "Admins", value: 2 },
                  { name: "Heads", value: 8 },
                  { name: "Devs", value: 45 },
                ]}
                dataKey="value"
                innerRadius={60}
                outerRadius={90}
                stroke="none"
              >
                {COLORS.map((c, i) => (
                  <Cell key={i} fill={c} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
          {/* Custom Legend */}
          <div className="flex justify-center gap-4 text-xs text-slate-300 mt-[-20px]">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#60a5fa]"/> Admins</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#34d399]"/> Heads</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#f472b6]"/> Devs</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TEAM HEAD DASHBOARD */
/* ------------------------------------------------------------------ */

function TeamHeadCharts() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard
          icon={<Users className="text-blue-400" />}
          title="Team Members"
          value="12"
          sub="Active"
        />
        <StatCard
          icon={<CheckCircle2 className="text-emerald-400" />}
          title="Tasks Completed"
          value="24"
          sub="This Week"
        />
        <StatCard
          icon={<AlertCircle className="text-amber-400" />}
          title="Pending Reports"
          value="3"
          sub="Review Needed"
        />
      </div>

      <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white">Weekly Progress</CardTitle>
          <CardDescription className="text-slate-400">Completed vs Pending</CardDescription>
        </CardHeader>
        <CardContent className="h-[350px]">
          <ResponsiveContainer>
            <AreaChart data={teamHeadData}>
              <defs>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
              <Area type="monotone" dataKey="completed" stroke="#34d399" fillOpacity={1} fill="url(#colorCompleted)" />
              <Area type="monotone" dataKey="pending" stroke="#f59e0b" fillOpacity={1} fill="url(#colorPending)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DEVELOPER DASHBOARD */
/* ------------------------------------------------------------------ */

function DeveloperCharts() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="md:col-span-2 bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white">My Work Hours</CardTitle>
          <CardDescription className="text-slate-400">Daily report based</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer>
            <BarChart data={developerData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} width={40} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
              <Bar dataKey="hours" fill="#60a5fa" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-600/20 to-blue-900/40 border border-blue-500/30 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <TrendingUp className="text-blue-400" /> Consistency
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-5xl font-bold text-white mb-2">94%</div>
          <p className="text-blue-200 text-sm mb-6">Report submission rate</p>
          <div className="h-3 bg-blue-900/50 rounded-full overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: "94%" }}
               transition={{ duration: 1, delay: 0.5 }}
               className="h-full bg-blue-400 rounded-full" 
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STAT CARD */
/* ------------------------------------------------------------------ */

function StatCard({ icon, title, value, sub }: any) {
  return (
    <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-lg hover:bg-white/10 transition-colors group">
      <CardContent className="p-6 flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-full border border-white/5 group-hover:scale-110 transition-transform">
           {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
          <p className="text-xs text-slate-500 mt-1">{sub}</p>
        </div>
      </CardContent>
    </Card>
  );
}