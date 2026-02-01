"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Lock,
  Loader2,
  FileText,
  BarChart3,
  Clock,
  ShieldCheck,
} from "lucide-react";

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

/* -------- Floating Background Icons -------- */
const FloatingIcons = () => {
  const icons = [
    { Icon: Lock, left: "12%", top: "18%", delay: 0 },
    { Icon: ShieldCheck, left: "80%", top: "12%", delay: 1 },
    { Icon: FileText, left: "18%", top: "75%", delay: 2 },
    { Icon: BarChart3, left: "85%", top: "70%", delay: 3 },
    { Icon: Clock, left: "50%", top: "45%", delay: 4 },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {icons.map(({ Icon, left, top, delay }, i) => (
        <motion.div
          key={i}
          style={{ left, top }}
          className="absolute text-white/25"
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, delay }}
        >
          <Icon size={56} />
        </motion.div>
      ))}
    </div>
  );
};

export default function ResetPasswordClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      alert("Invalid reset link");
      router.push("/login");
    }
  }, [token, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await axios.post("/api/auth/resetPassword", {
        token,
        newPassword: password,
      });

      alert("Password reset successful. Please login.");
      router.push("/login");
    } catch (err: any) {
      alert(err.response?.data?.error || "Reset failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-[#1c2c4c]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#223a66] via-[#1c2c4c] to-[#0f1a30]" />
      <FloatingIcons />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 w-full max-w-md"
      >
        <Card className="rounded-2xl bg-white/95 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-[#1c2c4c]">
              Reset Password
            </CardTitle>
            <CardDescription>
              Create a new secure password
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label>New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="password"
                    required
                    className="pl-10"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Confirm Password</Label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="password"
                    required
                    className="pl-10"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              <Button disabled={loading} className="w-full">
                {loading ? <Loader2 className="animate-spin" /> : "Reset Password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
