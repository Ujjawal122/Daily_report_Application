"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Users,
  Briefcase,
  LayoutDashboard,
  LogOut,
  User,
  Menu,
  ShieldCheck,
  Search,
  ChevronRight,
  FileText,
  BarChart3,
  CheckCircle2,
  Clock
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

// --- Background Animation ---
const FloatingIcons = () => {
  const icons = [
    { Icon: Users, x: "10%", y: "10%", delay: 0 },
    { Icon: ShieldCheck, x: "80%", y: "15%", delay: 2 },
    { Icon: CheckCircle2, x: "20%", y: "80%", delay: 4 },
    { Icon: Clock, x: "85%", y: "75%", delay: 1 },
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
  const router = useRouter();
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("TEAMS"); 

  useEffect(() => {
    fetchTeams();
  }, []);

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

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout',{},{withCredentials:true})
      router.push("/login")
    } catch (error) {
      console.log("failed to logout",error);
      
    }
  };


  
  

  // --- Sidebar Content ---
  const SidebarContent = () => (
    <div className="flex flex-col h-full text-white">
      <div className="p-6 border-b border-white/10 flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-lg">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-bold text-lg tracking-wide">AdminPortal</h2>
          <p className="text-xs text-blue-200">Company Management</p>
        </div>
      </div>

      <div className="flex-1 py-6 px-3 space-y-1">
        <Button
          variant="ghost"
          className={`w-full justify-start text-white hover:bg-white/10 ${activeTab === "TEAMS" ? "bg-white/10 border-r-4 border-blue-500" : ""}`}
          onClick={() => setActiveTab("TEAMS")}
        >
          <Users className="mr-3 h-5 w-5" /> Manage Teams
        </Button>
        
        <Button
          variant="ghost"
          className={`w-full justify-start text-white hover:bg-white/10 ${activeTab === "TASKS" ? "bg-white/10 border-r-4 border-blue-500" : ""}`}
          onClick={() => setActiveTab("TASKS")}
        >
          <Briefcase className="mr-3 h-5 w-5" /> Organization Tasks
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start text-white hover:bg-white/10"
        >
          <BarChart3 className="mr-3 h-5 w-5" /> Analytics
        </Button>
      </div>

      <div className="p-4 border-t border-white/10">
        <Card className="bg-blue-600 border-none text-white">
          <CardContent className="p-4 text-center">
            <p className="text-xs opacity-80 mb-2">Need Help?</p>
            <Button size="sm" variant="secondary" className="w-full text-xs h-7">Contact Support</Button>
          </CardContent>
        </Card>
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
        {/* Background Icons (Behind content) */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50 z-0" />
        <div className="absolute inset-0 z-0 opacity-50"><FloatingIcons /></div>

        {/* 3. Top Header (Right Upper) */}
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

          {/* Search Bar (Optional) */}
          <div className="hidden md:flex items-center relative w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search teams or members..." 
              className="pl-9 bg-slate-100 border-none focus-visible:ring-[#1c2c4c]" 
            />
          </div>

          {/* Right Side: Avatar & Profile */}
          <div className="flex items-center gap-4 ml-auto">
             <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-700">Administrator</p>
                <p className="text-xs text-slate-400">admin@company.com</p>
             </div>

             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10 border-2 border-slate-200">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@admin" />
                    <AvatarFallback className="bg-[#1c2c4c] text-white">AD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Admin Account</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      admin@company.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>View Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* 4. Main Page Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-[#1c2c4c]">
                  {activeTab === "TEAMS" ? "Team Overview" : "Task Management"}
                </h1>
                <p className="text-slate-500 mt-1">
                  Manage your organization's structure and performance.
                </p>
              </div>
              {activeTab === "TEAMS" && (
               
                <Button onClick={()=>{router.push('/assign-task')}} className="bg-[#1c2c4c] text-white hover:bg-blue-900 shadow-lg">
                  + Create New Team
                </Button>
              )}
            </div>

            {loading ? (
              <div className="grid gap-4 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-slate-200/50 rounded-xl animate-pulse" />
                ))}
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
                    <Card className="group relative overflow-hidden border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white/90 backdrop-blur">
                      {/* Decorative colored strip */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
                      
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                            <Users className="h-6 w-6" />
                          </div>
                          <div>
                            <h2 className="font-bold text-lg text-slate-800">{team.name}</h2>
                            <p className="text-xs text-slate-400">ID: {team._id.slice(-6)}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm p-3 bg-slate-50 rounded-lg">
                            <span className="text-slate-500 flex items-center gap-2">
                              <ShieldCheck className="h-4 w-4" /> Team Head
                            </span>
                            <span className="font-medium text-[#1c2c4c]">
                              {team.headId ? team.headId.name : "Unassigned"}
                            </span>
                          </div>
                          
                          <Button variant="ghost" className="w-full justify-between text-blue-600 hover:text-blue-700 hover:bg-blue-50 group-hover:pr-2 transition-all">
                            View Members <ChevronRight className="h-4 w-4" />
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