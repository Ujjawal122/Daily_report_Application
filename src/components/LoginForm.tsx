"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  Loader2,
  Mail,
  Lock,
  FileText,
  BarChart3,
  CheckCircle2,
  Clock,
  CalendarDays
} from "lucide-react";
import Link from "next/link";

/* ---------- Floating Background Icons ---------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: FileText, left: "8%", top: "15%", delay: 0 },
    { Icon: BarChart3, left: "82%", top: "12%", delay: 1 },
    { Icon: CheckCircle2, left: "18%", top: "78%", delay: 2 },
    { Icon: Clock, left: "85%", top: "70%", delay: 3 },
    { Icon: CalendarDays, left: "50%", top: "45%", delay: 4 }
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {icons.map(({ Icon, left, top, delay }, i) => (
        <motion.div
          key={i}
          style={{ left, top }}
          className="absolute text-white/25"
          initial={{ opacity: 0 }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.18, 0.32, 0.18],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay
          }}
        >
          <Icon size={56} />
        </motion.div>
      ))}
    </div>
  );
};

/* ---------- Login Page ---------- */
export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

 
async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setLoading(true);

  try {
    // 1️⃣ Login (sets cookie)
    await axios.post(
      "/api/auth/login",
      {
        email: form.email.trim().toLowerCase(),
        password: form.password
      },
      { withCredentials: true }
    );

    // 2️⃣ Fetch authenticated user
    const meRes = await axios.get("/api/auth/me", {
      withCredentials: true
    });

    const user = meRes.data;

    // 3️⃣ Redirect by role
    if (user.role === "COMPANY_ADMIN") {
      router.push("/dashboard/admin");
    } else if (user.role === "TEAM_HEAD") {
      router.push("/dashboard/team-head");
    } else {
      router.push("/dashboard/developer");
    }
  } catch (err: any) {
    alert(err.response?.data?.error || "Login failed");
  } finally {
    setLoading(false);
  }
}
  

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 bg-slate-900 overflow-hidden">
      <FloatingIcons />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md z-10"
      >
        <Card className="rounded-2xl border-white/10 bg-white/95 shadow-2xl backdrop-blur-md">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-3xl font-bold text-[#1c2c4c]">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-slate-500">
              Login to manage your work & reports
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="pl-10 h-11"
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="pl-10 h-11"
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Submit */}
              <Button
                disabled={loading}
                className="w-full h-11 rounded-xl font-semibold"
                style={{ backgroundColor: "#1c2c4c" }}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>

              <p className="text-center text-sm text-slate-500">
                Don’t have an account?{" "}
                <span
                  className="font-semibold cursor-pointer underline"
                  style={{ color: "#1c2c4c" }}
                  onClick={() => router.push("/signup")}
                >
                  Create account
                </span>
              </p>
                <p className="text-center text-gray-400 text-sm mt-2">
              <Link
                href="/forgetPassword"
                className="text-gray-600 hover:underline"
              >
                Forgot password?
              </Link>
            </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
