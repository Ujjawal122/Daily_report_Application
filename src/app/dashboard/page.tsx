"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Building2,
  Users,
  ClipboardList,
  FileText,
  Loader2,
  LogOut
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

type Role = "COMPANY_ADMIN" | "TEAM_HEAD" | "DEVELOPER";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    init();
  }, []);

  async function init() {
    try {
      const me = await axios.get("/api/auth/me", { withCredentials: true });
      setUser(me.data.user);

      if (me.data.user.role === "COMPANY_ADMIN") {
        const res = await axios.get("/api/dashboard/admin", { withCredentials: true });
        setData(res.data);
      }

      if (me.data.user.role === "TEAM_HEAD") {
        const res = await axios.get("/api/dashboard/team-head", { withCredentials: true });
        setData(res.data);
      }

      if (me.data.user.role === "DEVELOPER") {
        const res = await axios.get("/api/dashboard/developer", { withCredentials: true });
        setData(res.data);
      }
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await axios.post("/api/auth/logout", {}, { withCredentials: true });
    router.push("/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-400" size={40} />
      </div>
    );
  }

  function goToProfile() {
  if (!user) return;

  if (user.role === "COMPANY_ADMIN") {
    router.push("/dashboard/admin");
  } else if (user.role === "TEAM_HEAD") {
    router.push("/dashboard/team-head");
  } else {
    router.push("/dashboard/developer");
  }
}



  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* NAVBAR */}
     <nav className="border-b border-slate-800 px-6 py-4 flex justify-between">
  <div className="flex items-center gap-2">
    <Building2 className="text-blue-400" />
    <span className="font-black text-lg text-white">PROFLOW</span>
  </div>

  <div className="flex items-center gap-4">
    <div className="text-right">
      <p className="font-semibold text-white">{user.name}</p>
      <p className="text-xs text-blue-400 tracking-widest">
        {user.role.replace("_", " ")}
      </p>
    </div>

    <Button
      variant="outline"
      className="border-slate-700 text-black hover:bg-slate-800 hover:text-white"
      onClick={goToProfile}
    >
      Details
    </Button>

    <Button variant="ghost" onClick={logout} className="text-slate-300">
      <LogOut size={16} />
    </Button>
  </div>
</nav>


      <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">

        {/* ================= ADMIN ================= */}
        {user.role === "COMPANY_ADMIN" && (
          <>
            <h1 className="text-3xl font-black text-white">Organization Overview</h1>

            <div className="grid md:grid-cols-3 gap-6">
              {data.teams.map((team:any) => (
                <Card key={team._id} className="bg-slate-900 border-slate-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Users className="text-blue-400" />
                      {team.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p className="text-slate-400">
                      Team Head: <span className="text-slate-200">{team.teamHead?.name || "—"}</span>
                    </p>
                    <p className="text-slate-400">
                      Developers: <span className="text-white">{team.developerCount}</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* ================= TEAM HEAD ================= */}
        {user.role === "TEAM_HEAD" && (
          <>
            <h1 className="text-3xl font-black text-white">Team Dashboard</h1>

            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-6">
                <p className="text-slate-400 text-sm">Team</p>
                <h2 className="text-2xl font-black text-white">{data.team.name}</h2>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Developers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {data.developers.map((dev:any) => (
                    <div key={dev._id} className="flex justify-between text-sm">
                      <span>{dev.name}</span>
                      <span className="text-slate-400">{dev.email}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Tasks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {data.tasks.map((task:any) => (
                    <div key={task._id} className="flex justify-between">
                      <span >{task.title}</span>
                      <Badge className="bg-blue-500/15 text-blue-300">
                        {task.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* ================= DEVELOPER ================= */}
        {user.role === "DEVELOPER" && (
          <>
            <h1 className="text-3xl font-black text-white">My Work</h1>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <ClipboardList className="text-blue-400" /> Tasks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.tasks.map((task:any) => (
                  <div key={task._id} className="flex justify-between">
                    <span className="text-white">{task.title} </span>
                    <Badge className="bg-emerald-/15 text-emerald-300">
                      {task.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <FileText className="text-blue-400" /> Daily Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.reports.map((r:any) => (
                  <div key={r._id} className="text-sm">
                    <p className="text-slate-400">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-white">{r.progress}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}

      </main>
    </div>
  );
}
