"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  CheckCircle2,
  Briefcase,
  Menu,
  LayoutDashboard,
  FileText,
  Search,
  LogOut,
  Send,
  AlertCircle,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ---------------- Floating Background Icons ---------------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: ClipboardList, x: "10%", y: "15%", delay: 0 },
    { Icon: Users, x: "85%", y: "10%", delay: 2 },
    { Icon: Send, x: "20%", y: "80%", delay: 4 },
    { Icon: CheckCircle2, x: "75%", y: "75%", delay: 1 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-slate-400/10"
          initial={{ opacity: 0 }}
          animate={{ y: [0, -40, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{
            duration: 8,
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

export default function AssignTaskPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [developers, setDevelopers] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedToId: "",
  });

  /* ---------------- Fetch Developers ---------------- */
  useEffect(() => {
    async function fetchDevelopers() {
      try {
        // 🔴 Replace this endpoint with your real one later
        const res = await axios.get("/api/user/team-members", {
          withCredentials: true,
        });
        setDevelopers(res.data.members);
      } catch {
        // Temporary fallback (UI only)
        setDevelopers([
          { _id: "1", name: "Alice Developer" },
          { _id: "2", name: "Bob Backend" },
          { _id: "3", name: "Charlie Frontend" },
        ]);
      }
    }
    fetchDevelopers();
  }, []);

  /* ---------------- Submit Task ---------------- */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "/api/Task/create",
        {
          title: formData.title,
          description: formData.description,
          assignedToId: formData.assignedToId,
        },
        { withCredentials: true }
      );

      router.push("/dashboard/team-head");
    } catch (error: any) {
      alert(error.response?.data?.message || "Task assignment failed");
    } finally {
      setLoading(false);
    }
  }


  async function Onlogout(){
    try {
        await axios.post('api/auth/logout',{},{withCredentials:true})
        router.push('/login')
    } catch (error) {
        console.log("failed to logout",error);
        
    }
  }



  /* ---------------- Sidebar ---------------- */
  const Sidebar = () => (
    <div className="flex flex-col h-full text-white">
      <div className="p-6 border-b border-white/10 flex items-center gap-3">
        <div className="p-2 bg-emerald-600 rounded-lg">
          <Briefcase className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-bold">Team Head</h2>
          <p className="text-xs text-emerald-200">Management</p>
        </div>
      </div>

      <div className="flex-1 p-3 space-y-1">
        <Button
          variant="ghost"
          className="w-full justify-start text-white hover:bg-white/10"
          onClick={() => router.push("/dashboard/team-head")}
        >
          <LayoutDashboard className="mr-3 h-5 w-5" />
          Dashboard
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start bg-white/10 border-r-4 border-emerald-500"
        >
          <ClipboardList className="mr-3 h-5 w-5" />
          Assign Task
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start text-white hover:bg-white/10"
        >
          <FileText className="mr-3 h-5 w-5" />
          Reports
        </Button>
      </div>

      <div className="p-4 border-t border-white/10 flex items-center gap-3">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>TH</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">Team Head</p>
          <p className="text-xs text-emerald-200">Online</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 bg-[#1c2c4c]">
        <Sidebar />
      </aside>

      {/* Main */}
      <div className="flex-1 relative overflow-hidden">
        <FloatingIcons />

        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur border-b">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 bg-[#1c2c4c] w-64">
              <Sidebar />
            </SheetContent>
          </Sheet>

          <div className="hidden md:flex relative w-80">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input className="pl-9 bg-slate-100" placeholder="Search..." />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>TH</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent onClick={Onlogout} align="end">
              <DropdownMenuItem className="text-red-600">
                <LogOut  className="mr-2 h-4 w-4" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Form */}
        <main className="flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl"
          >
            <Card className="border-t-4 border-emerald-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="text-emerald-600" />
                  Assign New Task
                </CardTitle>
                <CardDescription>
                  Assign tasks to developers in your team.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label>Task Title</Label>
                    <Input
                      required
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label>Assign To</Label>
                    <Select
                      onValueChange={(v) =>
                        setFormData({ ...formData, assignedToId: v })
                      }
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Developer" />
                      </SelectTrigger>
                      <SelectContent>
                        {developers.map((d) => (
                          <SelectItem key={d._id} value={d._id}>
                            {d.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      required
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="bg-blue-50 border p-3 rounded flex gap-2 text-sm">
                    <AlertCircle className="text-blue-600" />
                    Developer will see the task instantly.
                  </div>

                  {/* ✅ FIXED BUTTON ALIGNMENT */}
                 <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-end">
  <Button
    type="button"
    variant="outline"
    className="w-full sm:w-auto"
    onClick={() => router.back()}
  >
    Cancel
  </Button>

  <Button
    type="submit"
    className="w-full sm:w-auto bg-[#1c2c4c] text-white"
    disabled={loading}
  >
    {loading ? "Assigning..." : "Confirm Assignment"}
  </Button>
</div>

                </form>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
