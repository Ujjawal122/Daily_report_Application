"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Users,
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  Send,
  Plus,
  Calendar,
  Building2
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

/* ---------- Background Floating Icons ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: Users, x: "5%", y: "15%", delay: 0 },
    { Icon: ClipboardList, x: "85%", y: "10%", delay: 2 },
    { Icon: FileText, x: "15%", y: "80%", delay: 4 },
    { Icon: CheckCircle2, x: "80%", y: "85%", delay: 1 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-blue-400/10"
          style={{ left: x, top: y }}
          animate={{ y: [0, -30, 0], opacity: [0.03, 0.08, 0.03] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            delay,
            ease: "easeInOut"
          }}
        >
          <Icon size={120} strokeWidth={1} />
        </motion.div>
      ))}
    </div>
  );
};

export default function TeamHeadPage() {
  const [team, setTeam] = useState<any>(null);
  const [developers, setDevelopers] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assignedToId: "",
    dueDate: ""
  });

  /* ---------- Fetch Functions ---------- */

  async function fetchTeam() {
    const res = await axios.get("/api/team-head/team", {
      withCredentials: true
    });
    setTeam(res.data.team);
  }

  async function fetchDevelopers() {
    const res = await axios.get("/api/team-head/team/members", {
      withCredentials: true
    });
    setDevelopers(res.data.developers || []);
  }

  async function fetchTasks() {
    const res = await axios.get("/api/team-head/tasks", {
      withCredentials: true
    });
    setTasks(res.data.tasks || []);
  }

  async function fetchReports() {
    const res = await axios.get("/api/team-head/daily-reports", {
      withCredentials: true
    });
    setReports(res.data.reports || []);
  }

  useEffect(() => {
    const init = async () => {
      try {
        await Promise.all([
          fetchTeam(),
          fetchDevelopers(),
          fetchTasks(),
          fetchReports()
        ]);
      } catch {
        toast.error("Failed to load team data");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  /* ---------- Assign Task ---------- */

  async function handleAssignTask(e: React.FormEvent) {
    e.preventDefault();

    if (!newTask.title || !newTask.assignedToId) {
      return toast.error("Task title & developer required");
    }

    setSubmitting(true);
    try {
      await axios.post(
        "/api/team-head/assign-task",
        newTask,
        { withCredentials: true }
      );

      toast.success("Task assigned successfully");
      setNewTask({
        title: "",
        description: "",
        assignedToId: "",
        dueDate: ""
      });
      fetchTasks();
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Assignment failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-[#1c2c4c] overflow-x-hidden">
      <FloatingIcons />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-xl border border-blue-500/30 text-blue-400">
              <Building2 size={20} />
            </div>
            <span className="text-blue-300 font-bold tracking-[0.2em] text-[10px] uppercase">
              {team?.name || "Team Dashboard"}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Team Head <span className="text-blue-400">Command</span>
          </h1>

          <p className="text-slate-400 mt-3 max-w-lg">
            Assign tasks, monitor execution, and review daily reports.
          </p>
        </motion.div>

        {/* Team Overview */}
        {team && (
          <Card className="bg-white/95 rounded-[2.5rem] shadow-2xl border-none mb-12">
            <CardContent className="p-8 flex flex-col md:flex-row justify-between gap-8">
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400">
                  Team
                </p>
                <h2 className="text-3xl font-black text-[#1c2c4c]">
                  {team.name}
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Managing {developers.length} developers
                </p>
              </div>

              <div className="flex gap-10">
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase">
                    Developers
                  </p>
                  <p className="text-3xl font-black text-blue-600">
                    {developers.length}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase">
                    Tasks
                  </p>
                  <p className="text-3xl font-black text-emerald-600">
                    {tasks.length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Assign Task */}
          <Card className="bg-white/95 rounded-[2.5rem] shadow-2xl border-none lg:col-span-1">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-2xl font-black text-[#1c2c4c] flex items-center gap-2">
                <Plus className="text-blue-500" /> Assign Task
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <form onSubmit={handleAssignTask} className="space-y-4">
                <Input
                  placeholder="Task title"
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask({ ...newTask, title: e.target.value })
                  }
                />

                <select
                  className="w-full h-12 rounded-xl bg-slate-50 px-4 text-sm"
                  value={newTask.assignedToId}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      assignedToId: e.target.value
                    })
                  }
                >
                  <option value="">Select Developer</option>
                  {developers.map((dev) => (
                    <option key={dev._id} value={dev._id}>
                      {dev.name} ({dev.email})
                    </option>
                  ))}
                </select>

                <Input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) =>
                    setNewTask({ ...newTask, dueDate: e.target.value })
                  }
                />

                <Textarea
                  placeholder="Task description"
                  value={newTask.description}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      description: e.target.value
                    })
                  }
                />

                <Button
                  disabled={submitting}
                  className="w-full h-14 rounded-2xl bg-[#1c2c4c] text-white"
                >
                  {submitting ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Assign Task
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Tasks & Reports */}
          <div className="lg:col-span-2 space-y-10">
            {/* Tasks */}
            <div>
              <h3 className="text-white font-black text-xl mb-4 flex items-center gap-2">
                <ClipboardList className="text-blue-400" /> Tasks
              </h3>

              {loading ? (
                <Loader2 className="animate-spin text-blue-400" />
              ) : (
                tasks.map((task) => (
                  <Card
                    key={task._id}
                    className="mb-4 bg-white/5 border border-white/10 rounded-3xl p-6"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-white">
                          {task.title}
                        </p>
                        <p className="text-xs text-slate-400">
                          @{task.assignedToId?.name}
                        </p>
                      </div>
                      <Badge
                        className={
                          task.status === "COMPLETED"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-blue-500/20 text-blue-400"
                        }
                      >
                        {task.status}
                      </Badge>
                    </div>
                  </Card>
                ))
              )}
            </div>

            {/* Reports */}
            <div>
              <h3 className="text-white font-black text-xl mb-4 flex items-center gap-2">
                <FileText className="text-blue-400" /> Daily Reports
              </h3>

              {reports.length === 0 ? (
                <p className="text-slate-500">No reports yet.</p>
              ) : (
                reports.map((r) => (
                  <Card
                    key={r._id}
                    className="mb-4 bg-white rounded-[2rem] p-6"
                  >
                    <div className="flex justify-between mb-4">
                      <p className="font-black text-[#1c2c4c]">
                        {r.userId?.name}
                      </p>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-sm">
                      <strong>Progress:</strong> {r.progress}
                    </p>
                    <p className="text-sm">
                      <strong>Blockers:</strong>{" "}
                      {r.blockers || "None"}
                    </p>
                    <p className="text-sm">
                      <strong>Next:</strong>{" "}
                      {r.nextPlan || "—"}
                    </p>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
