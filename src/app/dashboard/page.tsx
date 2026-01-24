"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  LogOut,
  Users,
  Briefcase,
  Trophy,
  CheckCircle2,
  Clock,
  Building2,
  TrendingUp,
  FileText,
  Loader2,
  ChevronRight,
  ClipboardList
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

/* ---------- Floating Icons Background ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: Building2, x: "10%", y: "20%", delay: 0 },
    { Icon: Users, x: "85%", y: "15%", delay: 2 },
    { Icon: Trophy, x: "15%", y: "80%", delay: 4 },
    { Icon: LayoutDashboard, x: "80%", y: "75%", delay: 1 }
  ];
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-blue-400/5"
          style={{ left: x, top: y }}
          animate={{ y: [0, -30, 0], opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 10, repeat: Infinity, delay }}
        >
          <Icon size={140} strokeWidth={1} />
        </motion.div>
      ))}
    </div>
  );
};

export default function UnifiedDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await axios.get("/api/auth/me");
      setUser(res.data.user);
      
      setLoading(false);
    } catch (err) {
      router.push("/login");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      router.push("/login");
    } catch (err) {
      console.error("Logout failed");
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#1c2c4c] flex items-center justify-center">
      <Loader2 className="text-blue-400 animate-spin" size={40} />
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#1c2c4c] text-white selection:bg-blue-500/30">
      <FloatingIcons />
      
      {/* Top Navbar */}
      <nav className="relative z-20 border-b border-white/10 bg-[#1c2c4c]/50 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Building2 size={20} className="text-white" />
            </div>
            <span className="font-black tracking-tighter text-xl">PRO<span className="text-blue-500">FLOW</span></span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right mr-2">
              <p className="text-xs font-bold text-white leading-none">{user?.name || "User"}</p>
              <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest mt-1">{user?.role}</p>
            </div>
            <Button 
              variant="ghost" 
              onClick={handleLogout}
              className="rounded-xl border border-white/10 hover:bg-red-500/10 hover:text-red-400 text-slate-400 transition-all"
            >
              <LogOut size={18} className="mr-2" /> Logout
            </Button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Dynamic Header */}
        <header className="mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-blue-400 font-black uppercase tracking-[0.3em] text-[10px] mb-2">
              {user?.organizationId || "Enterprise System"}
            </h2>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              {user?.role === "COMPANY_ADMIN" && <>Org <span className="text-blue-500">Achievements</span></>}
              {user?.role === "TEAM_HEAD" && <>Team <span className="text-blue-500">Squad</span></>}
              {user?.role === "DEVELOPER" && <>My <span className="text-blue-500">Roadmap</span></>}
            </h1>
          </motion.div>
        </header>

        {/* --- Dynamic Content Based on Role --- */}
        
        {/* 1. ADMIN VIEW: Achievements & Analytics */}
        {user?.role === "COMPANY_ADMIN" && (
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/5 border-white/10 border backdrop-blur-md rounded-[2rem] md:col-span-2">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="text-yellow-500" /> Key Milestones
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { title: "Quarterly Target", desc: "85% of projects delivered on time", progress: 85 },
                  { title: "Team Scaling", desc: "Expanded to 4 new departments", progress: 100 },
                  { title: "Efficiency", desc: "Daily reports completion rate", progress: 92 },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-bold text-slate-300">{item.title}</span>
                      <span className="text-blue-400">{item.progress}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} animate={{ width: `${item.progress}%` }} 
                        className="h-full bg-blue-500" 
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            <div className="space-y-8">
              <StatWidget title="Total Revenue" value="$420k" icon={<TrendingUp />} color="text-emerald-400" />
              <StatWidget title="Active Users" value="156" icon={<Users />} color="text-blue-400" />
            </div>
          </div>
        )}

        {/* 2. TEAM HEAD VIEW: Developer Monitoring */}
        {user?.role === "TEAM_HEAD" && (
          <div className="grid grid-cols-1 gap-6">
             <h3 className="text-lg font-bold flex items-center gap-2"><Users className="text-blue-500" /> Developers in Action</h3>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Mocking developers working on tasks */}
                {[1, 2, 3].map((dev) => (
                  <Card key={dev} className="bg-white rounded-[2rem] border-none shadow-xl overflow-hidden group">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="h-12 w-12 rounded-2xl bg-[#1c2c4c] flex items-center justify-center text-white font-black">
                          D{dev}
                        </div>
                        <div>
                          <p className="font-black text-[#1c2c4c]">Developer {dev}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">Active on Task #{dev * 102}</p>
                        </div>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl flex justify-between items-center text-xs">
                        <span className="text-slate-500">Current Status</span>
                        <Badge className="bg-emerald-500/10 text-emerald-600 border-none">Coding</Badge>
                      </div>
                      <Button className="w-full mt-4 rounded-xl bg-[#1c2c4c] hover:bg-blue-600 transition-all text-xs h-10">
                        View Detailed Work <ChevronRight size={14} />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
             </div>
          </div>
        )}

        {/* 3. DEVELOPER VIEW: Individual Roadmap */}
        {user?.role === "DEVELOPER" && (
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/5 border-white/10 border backdrop-blur-md rounded-[2.5rem] md:col-span-2 p-8">
              <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <ClipboardList className="text-blue-500" /> Assigned Sprint
              </h3>
              <div className="space-y-4">
                {[
                  { task: "API Optimization", status: "In Progress", time: "2h left" },
                  { task: "Bug Fix: Auth Header", status: "Completed", time: "Done" },
                  { task: "Database Indexing", status: "Pending", time: "Tomorrow" },
                ].map((t, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${t.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {t.status === 'Completed' ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                      </div>
                      <span className="font-bold text-sm">{t.task}</span>
                    </div>
                    <Badge variant="outline" className="border-white/10 text-[10px]">{t.time}</Badge>
                  </div>
                ))}
              </div>
            </Card>
            <div className="bg-blue-600 rounded-[2.5rem] p-8 flex flex-col justify-between shadow-2xl shadow-blue-500/20">
              <div className="space-y-4">
                <div className="bg-white/20 w-fit p-3 rounded-2xl">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-black">Performance Score</h3>
                <p className="text-blue-100 text-sm">Your efficiency is up by 12% this week!</p>
              </div>
              <div className="text-6xl font-black mt-8">9.4</div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

function StatWidget({ title, value, icon, color }: any) {
  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-md p-6 rounded-[2rem] flex items-center justify-between">
      <div>
        <p className="text-[10px] font-black uppercase text-slate-400 mb-1">{title}</p>
        <p className="text-3xl font-black text-white">{value}</p>
      </div>
      <div className={`p-4 rounded-2xl bg-white/5 ${color}`}>
        {icon}
      </div>
    </div>
  );
}