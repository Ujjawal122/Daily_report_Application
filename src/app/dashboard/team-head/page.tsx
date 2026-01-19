"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Users,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  ClipboardList,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

/* ------------------------------------------------------------------ */
/* TYPES */
/* ------------------------------------------------------------------ */

type Task = {
  _id: string;
  title: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  assignedToId?: { name: string; email: string };
  dueDate?: string;
};

type Report = {
  _id: string;
  date: string;
  userId: { name: string; email: string };
  taskId?: { title: string };
};

/* ------------------------------------------------------------------ */
/* PAGE */
/* ------------------------------------------------------------------ */

export default function TeamHeadDashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [tasksRes, reportsRes] = await Promise.all([
          axios.get("/api/team-head/tasks", { withCredentials: true }),
          axios.get("/api/team-head/daily-reports", { withCredentials: true }),
        ]);

        setTasks(tasksRes.data.tasks || []);
        setReports(reportsRes.data.reports || []);
      } catch (err) {
        console.error("Failed to load team-head dashboard data");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  /* ---------------- Derived Stats ---------------- */
  const completedTasks = tasks.filter(t => t.status === "COMPLETED").length;
  const pendingTasks = tasks.filter(t => t.status !== "COMPLETED").length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f1a30] text-slate-400">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mr-3" />
        Loading team dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1c2c4c] to-[#0f1a30] text-white p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-blue-400" size={28} />
          <div>
            <h1 className="text-3xl font-bold">Team Head Dashboard</h1>
            <p className="text-slate-400">Manage tasks & review daily reports</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <StatCard
            icon={<Users className="text-blue-400" />}
            title="Team Tasks"
            value={tasks.length}
            sub="Total assigned"
          />
          <StatCard
            icon={<CheckCircle2 className="text-emerald-400" />}
            title="Completed"
            value={completedTasks}
            sub="Finished tasks"
          />
          <StatCard
            icon={<AlertCircle className="text-amber-400" />}
            title="Pending"
            value={pendingTasks}
            sub="Needs attention"
          />
        </div>

        {/* Tasks */}
        <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="text-blue-400" /> Tasks
            </CardTitle>
            <CardDescription className="text-slate-400">
              All tasks assigned to your team
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {tasks.length === 0 && (
              <p className="text-slate-500 text-sm">No tasks found</p>
            )}

            {tasks.map(task => (
              <div
                key={task._id}
                className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-4"
              >
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-xs text-slate-400">
                    Assigned to: {task.assignedToId?.name || "N/A"}
                  </p>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full border ${
                    task.status === "COMPLETED"
                      ? "border-emerald-400 text-emerald-300"
                      : task.status === "IN_PROGRESS"
                      ? "border-blue-400 text-blue-300"
                      : "border-amber-400 text-amber-300"
                  }`}
                >
                  {task.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reports */}
        <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-xl">
          <CardHeader>
            <CardTitle>Daily Reports</CardTitle>
            <CardDescription className="text-slate-400">
              Submitted by developers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {reports.length === 0 && (
              <p className="text-slate-500 text-sm">No reports submitted yet</p>
            )}

            {reports.map(report => (
              <div
                key={report._id}
                className="bg-white/5 border border-white/10 rounded-lg p-4"
              >
                <p className="font-medium">{report.userId.name}</p>
                <p className="text-xs text-slate-400">
                  Task: {report.taskId?.title || "General"}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {new Date(report.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STAT CARD */
/* ------------------------------------------------------------------ */

function StatCard({ icon, title, value, sub }: any) {
  return (
    <Card className="bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
      <CardContent className="p-6 flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-full border border-white/10">
          {icon}
        </div>
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold text-white">{value}</h3>
          <p className="text-xs text-slate-500">{sub}</p>
        </div>
      </CardContent>
    </Card>
  );
}
