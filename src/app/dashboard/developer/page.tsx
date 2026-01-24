"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  Send,
  LayoutDashboard,
  AlertCircle,
  Calendar,
  Building2
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/* ---------- Floating Icons Background ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: ClipboardList, x: "5%", y: "15%", delay: 0 },
    { Icon: CheckCircle2, x: "85%", y: "10%", delay: 2 },
    { Icon: Clock, x: "15%", y: "80%", delay: 4 },
    { Icon: FileText, x: "80%", y: "85%", delay: 1 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-blue-400/10"
          style={{ left: x, top: y }}
          animate={{ 
            y: [0, -30, 0], 
            opacity: [0.03, 0.08, 0.03],
            rotate: [0, 5, 0] 
          }}
          transition={{ duration: 12, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          <Icon size={120} strokeWidth={1} />
        </motion.div>
      ))}
    </div>
  );
};

interface Task {
  _id: string;
  title: string;
  description: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  createdAt: string;
}

export default function DeveloperDashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [orgName, setOrgName] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [reports, setReports] = useState<Record<string, { progress: string; blockers: string; nextPlan: string }>>({});

  useEffect(() => {
    const init = async () => {
      await Promise.all([fetchTasks(), fetchOrgInfo()]);
      setLoading(false);
    };
    init();
  }, []);

  async function fetchOrgInfo() {
    try {
      const res = await axios.get("/api/auth/me");
      setOrgName(res.data.organizationId);
    } catch (err) { console.error(err); }
  }

  async function fetchTasks() {
    try {
      const res = await axios.get("/api/developer/my-tasks");
      setTasks(res.data.tasks || []);
    } catch {
      router.push("/login");
    }
  }

  async function updateStatus(taskId: string, status: Task["status"]) {
    try {
      await axios.patch("/api/developer/update-task", { taskId, status });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? { ...t, status } : t)));
      toast.success("Status updated");
    } catch { toast.error("Update failed"); }
  }

  async function submitReport(taskId: string) {
    const report = reports[taskId];
    if (!report?.progress) {
      toast.error("Progress is required");
      return;
    }
    setSubmitting(taskId);
    try {
      await axios.post("/api/developer/daily-report/my-reports", { taskId, ...report });
      toast.success("Report submitted");
      setReports(p => ({ ...p, [taskId]: { progress: "", blockers: "", nextPlan: "" } }));
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Submission failed");
    } finally { setSubmitting(null); }
  }

  return (
    // FULL PAGE DARK THEME
    <div className="relative min-h-screen w-full bg-[#1c2c4c] selection:bg-blue-500/30 overflow-x-hidden">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,58,138,0.5),transparent)] pointer-events-none" />
      <FloatingIcons />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-500/20 rounded-xl border border-blue-500/30">
                <Building2 className="text-blue-400" size={20} />
              </div>
              <span className="text-blue-300 font-bold tracking-[0.2em] text-[10px] uppercase">
                {orgName || "Developer Console"}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Project <span className="text-blue-400">Hub</span>
            </h1>
            <p className="text-slate-400 mt-3 text-sm sm:text-base max-w-lg">
              Manage your technical roadmap and log daily progress updates for the organization.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-5 bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] shadow-2xl"
          >
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <ClipboardList size={24} />
            </div>
            <div className="pr-4">
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Active Tasks</p>
              <p className="text-3xl font-black text-white">{tasks.length}</p>
            </div>
          </motion.div>
        </div>

        {/* Task Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[450px] bg-white/5 rounded-[2.5rem] animate-pulse border border-white/5" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center bg-white/5 backdrop-blur-md rounded-[3rem] border border-white/10">
            <CheckCircle2 size={60} className="text-blue-500/20 mb-4" />
            <h3 className="text-xl font-bold text-white">No Assigned Tasks</h3>
            <p className="text-slate-400 text-sm mt-1">Enjoy the breather! You're all caught up.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {tasks.map((task, idx) => (
                <motion.div
                  key={task._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  layout
                >
                  <Card className="bg-white/95 backdrop-blur-sm rounded-[2.5rem] shadow-2xl border-none h-full flex flex-col group transition-all duration-300 hover:-translate-y-2">
                    <CardHeader className="p-8 pb-4">
                      <div className="flex justify-between items-start mb-4">
                        <Badge className={`rounded-lg px-3 py-1 text-[10px] font-bold ${
                          task.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' :
                          task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700 hover:bg-blue-100' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {task.status.replace("_", " ")}
                        </Badge>
                        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1.5 uppercase tracking-tighter">
                          <Calendar size={12} /> {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <CardTitle className="text-2xl font-black text-[#1c2c4c] group-hover:text-blue-600 transition-colors">
                        {task.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="p-8 pt-0 space-y-6 flex-grow flex flex-col">
                      <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                        {task.description}
                      </p>

                      <div className="flex gap-3 mt-auto">
                        <Button
                          variant={task.status === "IN_PROGRESS" ? "default" : "outline"}
                          className="flex-1 rounded-2xl h-11 text-xs font-bold transition-all active:scale-95"
                          onClick={() => updateStatus(task._id, "IN_PROGRESS")}
                        >
                          In Progress
                        </Button>
                        <Button
                          variant={task.status === "COMPLETED" ? "default" : "outline"}
                          className={`flex-1 rounded-2xl h-11 text-xs font-bold transition-all active:scale-95 ${task.status === "COMPLETED" ? "bg-emerald-600 hover:bg-emerald-700" : ""}`}
                          onClick={() => updateStatus(task._id, "COMPLETED")}
                        >
                          Complete
                        </Button>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-2 text-[#1c2c4c] font-black text-xs uppercase tracking-widest">
                          <FileText size={16} className="text-blue-500" />
                          Update Progress
                        </div>
                        
                        <Textarea
                          placeholder="What did you build today?"
                          className="bg-slate-50 border-none rounded-2xl text-sm min-h-[100px] focus-visible:ring-blue-500 p-4"
                          value={reports[task._id]?.progress || ""}
                          onChange={(e) => setReports(p => ({ ...p, [task._id]: { ...p[task._id], progress: e.target.value } }))}
                        />

                        <div className="grid grid-cols-2 gap-3">
                          <Textarea
                            placeholder="Blockers?"
                            className="bg-slate-50 border-none rounded-xl text-xs h-16 resize-none p-3"
                            value={reports[task._id]?.blockers || ""}
                            onChange={(e) => setReports(p => ({ ...p, [task._id]: { ...p[task._id], blockers: e.target.value } }))}
                          />
                          <Textarea
                            placeholder="Next step?"
                            className="bg-slate-50 border-none rounded-xl text-xs h-16 resize-none p-3"
                            value={reports[task._id]?.nextPlan || ""}
                            onChange={(e) => setReports(p => ({ ...p, [task._id]: { ...p[task._id], nextPlan: e.target.value } }))}
                          />
                        </div>

                        <Button
                          className="w-full bg-[#1c2c4c] hover:bg-blue-700 text-white rounded-2xl font-bold h-12 shadow-xl shadow-blue-500/10 active:scale-95 transition-all"
                          onClick={() => submitReport(task._id)}
                          disabled={submitting === task._id}
                        >
                          {submitting === task._id ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Send size={16} className="mr-2" /> Send Report</>}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}