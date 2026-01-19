"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/* ---------- Background Floating Icons ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: Users, x: "10%", y: "15%", delay: 0 },
    { Icon: ShieldCheck, x: "80%", y: "20%", delay: 2 },
    { Icon: CheckCircle2, x: "20%", y: "80%", delay: 4 },
    { Icon: Clock, x: "85%", y: "75%", delay: 1 }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {icons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-slate-400/10"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 8 + i,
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

interface PendingUser {
  _id: string;
  name: string;
  email: string;
  role: "DEVELOPER" | "TEAM_HEAD";
}

/* ---------- Admin Page ---------- */
export default function AdminPage() {
  const [users, setUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  async function fetchPendingUsers() {
    try {
      const res = await axios.get(
        "/api/admin/pending-users",
        { withCredentials: true }
      );

      setUsers(res.data.user || []);
    } catch (error) {
      console.error("Failed to fetch pending users", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(
    userId: string,
    action: "APPROVED" | "REJECTED"
  ) {
    try {
      await axios.post(
        "/api/admin/approval-reject",
        { userId, action },
        { withCredentials: true }
      );

      setUsers(prev => prev.filter(u => u._id !== userId));
    } catch {
      alert("Action failed");
    }
  }

  return (
    <div className="relative min-h-screen bg-slate-50 p-6 overflow-hidden">
      <FloatingIcons />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1c2c4c]">
            Pending User Approvals
          </h1>
          <p className="text-slate-500 mt-1">
            Approve or reject users requesting access to your organization.
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="h-32 bg-slate-200/50 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : users.length === 0 ? (
          <div className="text-center text-slate-500 mt-20">
            🎉 No pending approvals
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user, index) => (
              <motion.div
                key={user._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-slate-200 hover:shadow-xl transition-all bg-white/90 backdrop-blur">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Users className="h-6 w-6" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg">
                          {user.name}
                        </h2>
                        <p className="text-xs text-slate-400">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm bg-slate-50 p-3 rounded-lg">
                      <span className="text-slate-500">Requested Role</span>
                      <span className="font-medium text-[#1c2c4c]">
                        {user.role}
                      </span>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() =>
                          handleAction(user._id, "APPROVED")
                        }
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Approve
                      </Button>

                      <Button
                        variant="destructive"
                        className="flex-1"
                        onClick={() =>
                          handleAction(user._id, "REJECTED")
                        }
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
