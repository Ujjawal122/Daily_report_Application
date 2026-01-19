"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
  Loader2
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

/* ---------- Background Animation ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: ClipboardList, x: "10%", y: "15%", delay: 0 },
    { Icon: CheckCircle2, x: "80%", y: "20%", delay: 2 },
    { Icon: Clock, x: "20%", y: "80%", delay: 4 },
    { Icon: FileText, x: "85%", y: "75%", delay: 1 }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {icons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-slate-400/10"
          style={{ left: x, top: y }}
          animate={{ y: [0, -40, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay,
            ease: "easeInOut"
          }}
        >
          <Icon size={64} />
        </motion.div>
      ))}
    </div>
  );
};

export default function DeveloperDashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState({
    taskId: "",
    progress: "",
    blockers: "",
    nextPlan: ""
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    try {
      const res = await axios.get("/api/developer/my-tasks", {
        withCredentials: true
      });
      setTasks(res.data.tasks || []);
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(taskId: string, status: string) {
    await axios.patch(
      "/api/developer/update-task",
      { taskId, status },
      { withCredentials: true }
    );
    fetchTasks();
  }

  async function submitReport() {
    await axios.post(
      "/api/developer/daily-report/my-reports",
      report,
      { withCredentials: true }
    );
    setReport({ taskId: "", progress: "", blockers: "", nextPlan: "" });
    alert("Daily report submitted");
  }

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1c2c4c] to-[#0f1a30]" />
      <FloatingIcons />

      <main className="relative z-10 max-w-7xl mx-auto p-4 md:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white">
            Developer Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Track your tasks and submit daily progress
          </p>
        </motion.div>

        {/* Tasks */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <Card
                key={task._id}
                className="bg-white/95 backdrop-blur shadow-xl"
              >
                <CardHeader>
                  <CardTitle className="text-[#1c2c4c]">
                    {task.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">
                    {task.description}
                  </p>

                  <Badge
                    className={
                      task.status === "COMPLETED"
                        ? "bg-emerald-600"
                        : task.status === "IN_PROGRESS"
                        ? "bg-blue-600"
                        : "bg-slate-500"
                    }
                  >
                    {task.status}
                  </Badge>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateStatus(task._id, "IN_PROGRESS")
                      }
                    >
                      In Progress
                    </Button>
                    <Button
                      size="sm"
                      onClick={() =>
                        updateStatus(task._id, "COMPLETED")
                      }
                      className="bg-emerald-600 hover:bg-emerald-500"
                    >
                      Complete
                    </Button>
                  </div>

                  {/* Daily Report */}
                  <div className="space-y-2 pt-2">
                    <Textarea
                      placeholder="Progress update..."
                      onChange={(e) =>
                        setReport({
                          ...report,
                          taskId: task._id,
                          progress: e.target.value
                        })
                      }
                    />
                    <Textarea
                      placeholder="Blockers (optional)"
                      onChange={(e) =>
                        setReport({
                          ...report,
                          blockers: e.target.value
                        })
                      }
                    />
                    <Textarea
                      placeholder="Next plan (optional)"
                      onChange={(e) =>
                        setReport({
                          ...report,
                          nextPlan: e.target.value
                        })
                      }
                    />
                    <Button
                      className="w-full bg-[#1c2c4c]"
                      onClick={submitReport}
                    >
                      Submit Daily Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
