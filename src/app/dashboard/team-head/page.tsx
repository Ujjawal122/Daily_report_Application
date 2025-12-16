"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  Users, 
  ClipboardList, 
  FileText, 
  LogOut, 
  Menu, 
  LayoutDashboard,
  User,
  Search,
  CheckCircle2,
  BarChart3,
  Clock,
  Briefcase
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// --- Background Animation Component ---
const FloatingIcons = () => {
  const icons = [
    { Icon: Users, x: "10%", y: "15%", delay: 0 },
    { Icon: ClipboardList, x: "85%", y: "10%", delay: 2 },
    { Icon: FileText, x: "20%", y: "80%", delay: 4 },
    { Icon: CheckCircle2, x: "75%", y: "75%", delay: 1 },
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

export default function TeamHeadPage() {
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("OVERVIEW");
  const router = useRouter();

  useEffect(() => {
    fetchTeams();
  }, []);

  async function fetchTeams() {
    try {
      const res = await axios.get("/api/Team/list", { withCredentials: true });
      setTeams(res.data.team || []);
    } catch (error) {
      console.error("Failed to fetch teams", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  }


  async function assignTask(){
    try {
      await axios.post("api/Team/assign-head",{},{withCredentials:true})
      router.push("/assign-task");
    } catch (error) {
      console.log("failed to assign task ",error);
    }
  }

  // --- Sidebar Content ---
  const SidebarContent = () => (
    <div className="flex flex-col h-full text-white">
      <div className="p-6 border-b border-white/10 flex items-center gap-3">
        <div className="p-2 bg-emerald-600 rounded-lg shadow-lg shadow-emerald-900/20">
          <Briefcase className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-bold text-lg tracking-wide">TeamLead</h2>
          <p className="text-xs text-emerald-200">Management Console</p>
        </div>
      </div>

      <div className="flex-1 py-6 px-3 space-y-1">
        <Button
          variant="ghost"
          className={`w-full justify-start text-white hover:bg-white/10 ${activeTab === "OVERVIEW" ? "bg-white/10 border-r-4 border-emerald-500" : ""}`}
          onClick={() => setActiveTab("OVERVIEW")}
        >
          <LayoutDashboard className="mr-3 h-5 w-5" /> Team Overview
        </Button>
        
        <Button
  variant="ghost"
  className={`w-full justify-start text-white hover:bg-white/10 ${
    activeTab === "ASSIGN"
      ? "bg-white/10 border-r-4 border-emerald-500"
      : ""
  }`}
  onClick={() => {
    setActiveTab("ASSIGN");
    assignTask();
  }}
>
  <ClipboardList className="mr-3 h-5 w-5" />
  Assign Tasks
</Button>

        <Button
          variant="ghost"
          className={`w-full justify-start text-white hover:bg-white/10 ${activeTab === "REPORTS" ? "bg-white/10 border-r-4 border-emerald-500" : ""}`}
          onClick={() => setActiveTab("REPORTS")}
        >
          <FileText className="mr-3 h-5 w-5" /> Daily Reports
        </Button>
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2">
          <Avatar className="h-8 w-8 border border-white/20">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>TH</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
             <p className="text-sm font-medium truncate">Team Head</p>
             <p className="text-xs text-emerald-200/70 truncate">Logged In</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      
      {/* 1. Desktop Sidebar (Left) */}
      <aside className="hidden md:block w-64 bg-[#1c2c4c] shadow-2xl z-20">
        <SidebarContent />
      </aside>

      {/* 2. Main Layout Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Icons */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-emerald-50/30 z-0" />
        <div className="absolute inset-0 z-0 opacity-50"><FloatingIcons /></div>

        {/* 3. Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200">
          
          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon"><Menu className="h-6 w-6 text-slate-700" /></Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 bg-[#1c2c4c] border-r-slate-700 w-64">
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center relative w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search developers or tasks..." 
              className="pl-9 bg-slate-100 border-none focus-visible:ring-[#1c2c4c]" 
            />
          </div>

          {/* Right Side: Profile Dropdown */}
          <div className="flex items-center ml-auto">
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:bg-slate-100">
                  <Avatar className="h-9 w-9 border border-slate-200">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@head" />
                    <AvatarFallback className="bg-[#1c2c4c] text-white">TH</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Team Head</p>
                    <p className="text-xs leading-none text-muted-foreground">head@company.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" /> <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BarChart3 className="mr-2 h-4 w-4" /> <span>Team Analytics</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" /> <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* 4. Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Page Title */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-[#1c2c4c]">My Teams</h1>
                <p className="text-slate-500 mt-1">Monitor performance and assign workloads.</p>
              </div>
              <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                 <Clock className="h-4 w-4" /> Today's Status: Active
              </div>
            </div>

            {/* Teams Grid */}
            {loading ? (
               <div className="grid gap-4 md:grid-cols-3">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="h-40 bg-slate-200/50 rounded-xl animate-pulse" />
                 ))}
               </div>
            ) : teams.length === 0 ? (
               <div className="text-center py-20 bg-white/50 backdrop-blur rounded-2xl border border-dashed border-slate-300">
                  <Users className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">No teams assigned to you yet.</p>
               </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {teams.map((team, index) => (
                  <motion.div
                    key={team._id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full bg-white/95 backdrop-blur shadow-lg border-t-4 border-t-emerald-500 hover:-translate-y-1 transition-all duration-300">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
                            <Users className="h-6 w-6" />
                          </div>
                          <div>
                            <CardTitle className="text-lg font-bold text-slate-800">{team.name}</CardTitle>
                            <p className="text-xs text-slate-400">Team ID: {team._id.slice(-4)}</p>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="mt-4 space-y-4">
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-3">
                           <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-[#1c2c4c] text-white">
                                {team.headId ? team.headId.name.charAt(0) : "?"}
                              </AvatarFallback>
                           </Avatar>
                           <div>
                              <p className="text-xs text-slate-500 uppercase font-bold">Team Head</p>
                              {team.headId ? (
                                <p className="text-sm font-semibold text-[#1c2c4c]">{team.headId.name}</p>
                              ) : (
                                <p className="text-sm font-semibold text-red-500">Unassigned</p>
                              )}
                           </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                           <Button variant="outline" className="w-full text-xs h-9 border-slate-200">
                              View Members
                           </Button>
                           <Button className="w-full text-xs h-9 bg-[#1c2c4c] hover:bg-[#2a3f66]">
                              Assign Task
                           </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}