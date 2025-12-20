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
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  Loader2,
  Mail,
  Lock,
  LogIn,
  FileText,
  BarChart3,
  CheckCircle2,
  Clock,
} from "lucide-react";

/* Floating background icons */
const FloatingIcons = () => {
  const icons = [
    { Icon: LogIn, left: "12%", top: "18%", delay: 0 },
    { Icon: FileText, left: "82%", top: "14%", delay: 1 },
    { Icon: BarChart3, left: "18%", top: "75%", delay: 2 },
    { Icon: CheckCircle2, left: "85%", top: "70%", delay: 3 },
    { Icon: Clock, left: "50%", top: "45%", delay: 4 },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {icons.map(({ Icon, left, top, delay }, index) => (
        <motion.div
          key={index}
          style={{ left, top }}
          className="absolute text-white/25 drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]"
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

export default function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        "/api/auth/login",
        {
          email: form.email.trim().toLowerCase(),
          password: form.password,
        },
        { withCredentials: true } 
      );

      if (data.role === "COMPANY_ADMIN")
        router.push("/dashboard/admin");
      else if (data.role === "TEAM_HEAD")
        router.push("/dashboard/team-head");
      else router.push("/dashboard/developer");
    } catch (err: any) {
      alert(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-[#1c2c4c]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#223a66] via-[#1c2c4c] to-[#0f1a30]" />
      <FloatingIcons />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 w-full max-w-md"
      >
        <Card className="rounded-2xl bg-white/95 shadow-2xl backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-[#1c2c4c]">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-slate-500">
              Login to continue your work
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="email"
                    required
                    className="pl-10"
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="password"
                    required
                    className="pl-10"
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button
                className="w-full h-11"
                style={{ backgroundColor: "#1c2c4c" }}
                disabled={loading}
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
                  className="cursor-pointer font-semibold hover:underline"
                  style={{ color: "#1c2c4c" }}
                  onClick={() => router.push("/signup")}
                >
                  Sign up
                </span>
              </p>
              <p className="text-center text-sm text-slate-500">
                {" "}
                <span
                  className="cursor-pointer font-semibold hover:underline"
                  style={{ color: "#1c2c4c" }}
                  onClick={() => router.push("/forgetPassword")}
                >
                  Forget Password
                </span>
              </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
