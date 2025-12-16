"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { 
  Users, 
  ShieldCheck, 
  Loader2, 
  Briefcase,
  LayoutGrid,
  Search,
  MoreVertical,
  UserCircle
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";

// --- Background Animation Component (Same as Developer Page) ---
const FloatingIcons = () => {
  const icons = [
    { Icon: Users, x: "10%", y: "10%", delay: 0 },
    { Icon: ShieldCheck, x: "80%", y: "15%", delay: 2 },
    { Icon: Briefcase, x: "20%", y: "80%", delay: 4 },
    { Icon: LayoutGrid, x: "85%", y: "75%", delay: 1 },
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

export default function AdminPage() {
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router=useRouter();

  useEffect(() => {
    fetchTeams();
  }, []);

  // 🔹 Fetch Teams
  async function fetchTeams() {
    try {
      const res = await axios.get("/api/Team/list");
      setTeams(res.data.team || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function Onlogout(){
    try {
      await axios.post('/api/auth/logout',{},{withCredentials:true})
      router.push('/login')
    } catch (error) {
      console.log("failed to logout",error);
      
    }
  }


  return (
    <div className="relative min-h-screen bg-slate-50 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1c2c4c] to-[#0f1a30] z-0" />
      <FloatingIcons />

      <main className="relative z-10 p-4 md:p-8 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <ShieldCheck className="text-blue-400 h-8 w-8" />
              Admin Dashboard
            </h1>
            <p className="text-slate-400 mt-1">Overview of all active teams and leadership</p>
          </div>
          
          <div className="flex gap-3">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-slate-200 text-sm font-medium flex items-center gap-2">
               {loading ? <Loader2 className="h-4 w-4 animate-spin"/> : <LayoutGrid className="h-4 w-4 text-blue-400"/>}
               {loading ? "Syncing..." : `${teams.length} Active Teams`}
            </div>
            <Button className="rounded-full bg-blue-600 hover:bg-blue-500 text-white">
               + New Team
            </Button>
          </div>
        </motion.div>

        {/* Content Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-300">
            <Loader2 className="h-10 w-10 animate-spin mb-4 text-blue-400" />
            <p>Loading organization data...</p>
          </div>
        ) : teams.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-12 text-center"
          >
            <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="h-8 w-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-bold text-white">No Teams Found</h3>
            <p className="text-slate-400 mt-2">Get started by creating your first team.</p>
          </motion.div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {teams.map((team, index) => (
              <motion.div
                key={team._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="h-full bg-white/95 backdrop-blur shadow-xl border-t-4 border-t-blue-500 hover:translate-y-[-4px] transition-all duration-300 group">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
                          {team.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <CardTitle className="text-lg font-bold text-[#1c2c4c]">
                            {team.name}
                          </CardTitle>
                          <p className="text-xs text-slate-400">ID: {team._id.slice(-6)}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-[#1c2c4c]">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Team Head Info */}
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 mt-2">
                       <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Team Head</p>
                       <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                             <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${team.headId?.name || 'User'}`} />
                             <AvatarFallback>TH</AvatarFallback>
                          </Avatar>
                          {team.headId ? (
                             <div>
                                <p className="text-sm font-semibold text-slate-800">{team.headId.name}</p>
                                <p className="text-[10px] text-slate-500">Authorized Lead</p>
                             </div>
                          ) : (
                             <div className="flex items-center gap-2 text-yellow-600">
                                <UserCircle className="h-4 w-4" />
                                <span className="text-sm font-medium">Not Assigned</span>
                             </div>
                          )}
                       </div>
                    </div>

                    {/* Quick Stats / Actions */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                       <div className="text-center p-2 rounded-lg bg-blue-50/50">
                          <p className="text-lg font-bold text-blue-700">--</p>
                          <p className="text-[10px] text-blue-400 uppercase font-bold">Members</p>
                       </div>
                       <div className="text-center p-2 rounded-lg bg-emerald-50/50">
                          <p className="text-lg font-bold text-emerald-700">Active</p>
                          <p className="text-[10px] text-emerald-400 uppercase font-bold">Status</p>
                       </div>
                    </div>

                    <Button className="w-full bg-[#1c2c4c] hover:bg-[#2a3f66] text-white transition-colors">
                       Manage Team Details
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}