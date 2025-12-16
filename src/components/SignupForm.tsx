"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import axios from "axios";
import { 
  Loader2, 
  User, 
  Mail, 
  Lock, 
  Briefcase, 
  FileText, 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  CalendarDays 
} from "lucide-react";

// --- Background Floating Icons Component ---
const FloatingIcons = () => {
  const icons = [
    { Icon: FileText, left: "8%", top: "15%", delay: 0 },
    { Icon: BarChart3, left: "82%", top: "12%", delay: 1 },
    { Icon: CheckCircle2, left: "18%", top: "78%", delay: 2 },
    { Icon: Clock, left: "85%", top: "70%", delay: 3 },
    { Icon: CalendarDays, left: "50%", top: "45%", delay: 4 },
    { Icon: FileText, left: "12%", top: "45%", delay: 5 },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {icons.map(({ Icon, left, top, delay }, index) => (
        <motion.div
          key={index}
          style={{ left, top }}
          className="
            absolute
            text-white/25
            drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]
          "
          initial={{ opacity: 0 }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.18, 0.32, 0.18],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
        >
          <Icon size={56} />
        </motion.div>
      ))}
    </div>
  );
};


export default function SignupForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "DEVELOPER",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("/api/auth/signUp", {
  name: form.name,
  email: form.email.trim().toLowerCase(),
  password: form.password,
  role: form.role,
});
      router.push("/pages/login");
    } catch (err: any) {
      alert(err.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-slate-900">
      
      {/* Animated Background */}
      <FloatingIcons />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        {/* Glassmorphism Card */}
        <Card className="rounded-2xl border-white/10 bg-white/95 shadow-2xl backdrop-blur-md">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-3xl font-bold text-[#1c2c4c]">
              Get Started
            </CardTitle>
            <CardDescription className="text-slate-500">
              Create your account to track daily progress
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name Input */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="John Doe"
                    required
                    className="pl-10 h-11 bg-slate-50 border-slate-200 focus-visible:ring-[#1c2c4c] transition-all hover:bg-white"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    required
                    className="pl-10 h-11 bg-slate-50 border-slate-200 focus-visible:ring-[#1c2c4c] transition-all hover:bg-white"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    required
                    className="pl-10 h-11 bg-slate-50 border-slate-200 focus-visible:ring-[#1c2c4c] transition-all hover:bg-white"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
              </div>

              {/* Role Select */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium">Role</Label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <select
                    className="w-full h-11 rounded-md border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1c2c4c] focus:ring-offset-0 transition-all hover:bg-white cursor-pointer"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    <option value="DEVELOPER">Developer</option>
                    <option value="TEAM_HEAD">Team Head</option>
                    <option value="COMPANY_ADMIN">Company Admin</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                className="w-full h-11 rounded-xl text-md font-semibold shadow-lg transition-transform active:scale-95"
                style={{ backgroundColor: "#1c2c4c" }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>

              <div className="text-center">
                <p className="text-sm text-slate-500">
                  Already have an account?{" "}
                  <span
                    className="cursor-pointer font-semibold underline-offset-4 hover:underline"
                    style={{ color: "#1c2c4c" }}
                    onClick={() => router.push("/login")}
                  >
                    Login here
                  </span>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}