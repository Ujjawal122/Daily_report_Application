"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Zap,
  Plus,
  UserCheck,
  Mail
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

/* ---------- Floating Icons ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: Users, x: "5%", y: "15%", delay: 0 },
    { Icon: ShieldCheck, x: "85%", y: "10%", delay: 2 },
    { Icon: CheckCircle2, x: "15%", y: "75%", delay: 4 },
    { Icon: Clock, x: "90%", y: "70%", delay: 1 },
    { Icon: Zap, x: "50%", y: "85%", delay: 3 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-slate-400/10"
          style={{ left: x, top: y }}
          animate={{ y: [0, -30, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 14, repeat: Infinity, delay }}
        >
          <Icon size={120} strokeWidth={1} />
        </motion.div>
      ))}
    </div>
  );
};

/* ---------- Types ---------- */
interface UserLite {
  _id: string;
  name: string;
  email: string;
  role: "DEVELOPER" | "TEAM_HEAD";
}

interface Team {
  _id: string;
  name: string;
  teamHead?: {
    name: string;
    email: string;
  };
}

export default function AdminPage() {
  const [pendingUsers, setPendingUsers] = useState<UserLite[]>([]);
  const [approvedDevelopers, setApprovedDevelopers] = useState<UserLite[]>([]);
  const [teamHeads, setTeamHeads] = useState<UserLite[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  /* Forms */
  const [teamForm, setTeamForm] = useState({
    name: "",
    teamHeadId: ""
  });

  const [assignForm, setAssignForm] = useState({
    developerId: "",
    teamId: ""
  });

  /* ---------- INIT ---------- */
  useEffect(() => {
    init();
  }, []);

  async function init() {
    try {
      await Promise.all([
        fetchPendingUsers(),
        fetchApprovedDevelopers(),
        fetchTeamHeads(),
        fetchTeams()
      ]);
    } catch {
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  }

  /* ---------- FETCH ---------- */

  async function fetchPendingUsers() {
    const res = await axios.get("/api/admin/pending-users", {
      withCredentials: true
    });
    setPendingUsers(res.data.user || []);
  }

  async function fetchApprovedDevelopers() {
    const res = await axios.get("/api/admin/approved-developers", {
      withCredentials: true
    });
    setApprovedDevelopers(res.data.developers || []);
  }

  async function fetchTeamHeads() {
    const res = await axios.get("/api/admin/team-heads", {
      withCredentials: true
    });
    setTeamHeads(res.data.teamHeads || []);
  }

  async function fetchTeams() {
    const res = await axios.get("/api/admin/team", {
      withCredentials: true
    });
    setTeams(res.data.teams || []);
  }

  /* ---------- APPROVAL ---------- */

  async function handleApproval(
    userId: string,
    action: "APPROVED" | "REJECTED"
  ) {
    await axios.post(
      "/api/admin/approval-reject",
      { userId, action },
      { withCredentials: true }
    );

    toast.success(`User ${action.toLowerCase()}`);

    await init();
  }

  /* ---------- CREATE TEAM ---------- */

  async function createTeam() {
    if (!teamForm.name || !teamForm.teamHeadId) {
      return toast.error("Team name & Team Head required");
    }

    await axios.post("/api/admin/team", teamForm, {
      withCredentials: true
    });

    toast.success("Team created");

    setTeamForm({ name: "", teamHeadId: "" });
    fetchTeams();
  }

  /* ---------- ASSIGN DEVELOPER ---------- */

  async function assignDeveloperToTeam() {
    if (!assignForm.developerId || !assignForm.teamId) {
      return toast.error("Select developer & team");
    }

    await axios.post(
      "/api/admin/assign-developer",
      assignForm,
      { withCredentials: true }
    );

    toast.success("Developer assigned to team");

    setAssignForm({ developerId: "", teamId: "" });
    fetchApprovedDevelopers();
  }

  if (loading) return null;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <FloatingIcons />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 space-y-16">

        {/* HEADER */}
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Admin <span className="text-blue-600">Control Panel</span>
          </h1>
          <p className="text-slate-500 mt-2">
            Approvals, teams, and developer assignment
          </p>
        </div>

        {/* CREATE TEAM */}
        <Card className="bg-white/80 rounded-3xl">
          <CardContent className="p-8 space-y-4">
            <h3 className="font-black flex gap-2">
              <Plus className="text-blue-600" /> Create Team
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              <Input
                placeholder="Team name"
                value={teamForm.name}
                onChange={(e) =>
                  setTeamForm({ ...teamForm, name: e.target.value })
                }
              />

              <select
                className="h-10 border rounded-md px-3"
                value={teamForm.teamHeadId}
                onChange={(e) =>
                  setTeamForm({ ...teamForm, teamHeadId: e.target.value })
                }
              >
                <option value="">Select Team Head</option>
                {teamHeads.map((th) => (
                  <option key={th._id} value={th._id}>
                    {th.name} ({th.email})
                  </option>
                ))}
              </select>

              <Button onClick={createTeam}>Create</Button>
            </div>
          </CardContent>
        </Card>

        {/* ASSIGN DEVELOPER */}
        <Card className="bg-white/80 rounded-3xl">
          <CardContent className="p-8 space-y-4">
            <h3 className="font-black flex gap-2">
              <Users className="text-blue-600" /> Assign Developer to Team
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              <select
                className="h-10 border rounded-md px-3"
                value={assignForm.developerId}
                onChange={(e) =>
                  setAssignForm({
                    ...assignForm,
                    developerId: e.target.value
                  })
                }
              >
                <option value="">Select Developer</option>
                {approvedDevelopers.map((dev) => (
                  <option key={dev._id} value={dev._id}>
                    {dev.name} ({dev.email})
                  </option>
                ))}
              </select>

              <select
                className="h-10 border rounded-md px-3"
                value={assignForm.teamId}
                onChange={(e) =>
                  setAssignForm({
                    ...assignForm,
                    teamId: e.target.value
                  })
                }
              >
                <option value="">Select Team</option>
                {teams.map((team) => (
                  <option key={team._id} value={team._id}>
                    {team.name}
                  </option>
                ))}
              </select>

              <Button onClick={assignDeveloperToTeam}>
                Assign
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* PENDING USERS */}
        <div>
          <h3 className="text-xl font-black mb-4 flex gap-2">
            <UserCheck className="text-blue-600" /> Pending Approvals
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {pendingUsers.map((user) => (
              <Card key={user._id} className="bg-white/80 rounded-3xl">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h4 className="font-bold">{user.name}</h4>
                    <p className="text-xs text-slate-400 flex gap-1">
                      <Mail size={12} /> {user.email}
                    </p>
                  </div>

                  <Badge>{user.role}</Badge>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleApproval(user._id, "APPROVED")}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="ghost"
                      className="text-red-600"
                      onClick={() => handleApproval(user._id, "REJECTED")}
                    >
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
