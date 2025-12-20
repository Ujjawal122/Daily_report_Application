"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Loader2,
  FileText,
  BarChart3,
  CheckCircle2,
  Clock,
  Mail,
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
    { Icon: ShieldCheck, left: "12%", top: "18%", delay: 0 },
    { Icon: FileText, left: "80%", top: "12%", delay: 1 },
    { Icon: BarChart3, left: "18%", top: "75%", delay: 2 },
    { Icon: CheckCircle2, left: "85%", top: "70%", delay: 3 },
    { Icon: Clock, left: "50%", top: "45%", delay: 4 },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {icons.map(({ Icon, left, top, delay }, i) => (
        <motion.div
          key={i}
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

export default function VerifyPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    code: "",
  });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("/api/auth/verify", {
        email: form.email.trim().toLowerCase(),
        code: form.code.trim(),
      });

      alert("Email verified successfully!");
      router.push("/login");
    } catch (err: any) {
      alert(err.response?.data?.error || "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-[#1c2c4c]">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#223a66] via-[#1c2c4c] to-[#0f1a30]" />

      {/* Floating Icons */}
      <FloatingIcons />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 w-full max-w-md"
      >
        <Card className="rounded-2xl bg-white/95 shadow-2xl backdrop-blur-md">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-3xl font-bold text-[#1c2c4c]">
              Verify Your Email
            </CardTitle>
            <CardDescription className="text-slate-500">
              Enter the verification code sent to your email
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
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

              {/* Verification Code */}
              <div className="space-y-2">
                <Label>Verification Code</Label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    required
                    placeholder="Enter 6-digit code"
                    className="pl-10 h-11 tracking-widest text-center"
                    onChange={(e) =>
                      setForm({ ...form, code: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button
                className="w-full h-11 rounded-xl font-semibold"
                style={{ backgroundColor: "#1c2c4c" }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify Email"
                )}
              </Button>

              <p className="text-center text-sm text-slate-500">
                Already verified?{" "}
                <span
                  className="cursor-pointer font-semibold hover:underline"
                  style={{ color: "#1c2c4c" }}
                  onClick={() => router.push("/login")}
                >
                  Login here
                </span>
              </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
