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
  User,
  Mail,
  Lock,
  Briefcase,
  Building2
} from "lucide-react";


const FloatingIcons = () => (
  <div className="absolute inset-0 z-10 pointer-events-none">
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute text-white/20"
        style={{
          left: `${Math.random() * 90}%`,
          top: `${Math.random() * 90}%`
        }}
        animate={{
          y: [0, -20, 0],
          opacity: [0.15, 0.3, 0.15]
        }}
        transition={{
          duration: 10 + i,
          repeat: Infinity
        }}
      >
        <Briefcase size={48} />
      </motion.div>
    ))}
  </div>
);


export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    organizationName: "",
    role: "DEVELOPER"
  });

 
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      let apiUrl = "";

      if (form.role === "COMPANY_ADMIN") {
        apiUrl = "/api/auth/signUp/company";
      } else if (form.role === "TEAM_HEAD") {
        apiUrl = "/api/auth/signUp/team-head";
      } else {
        apiUrl = "/api/auth/signUp/developer";
      }

     const res= await axios.post(apiUrl, {
        name: form.name,
        email: form.email.trim().toLowerCase(),
        password: form.password,
        organizationName: form.organizationName
      });

     if(res.status===201 ||res.status==200){
        router.push('/verify')
     }else{
      router.push('/login')
     }
    }catch(error:any){
      alert(error.res?.data?.error||"Signup is failed");
    }finally{
      setLoading(false);
    }
  }

  const showOrgInput =
    form.role === "COMPANY_ADMIN" ||
    form.role === "TEAM_HEAD" ||
    form.role === "DEVELOPER";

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
              Create Account
            </CardTitle>
            <CardDescription className="text-slate-500">
              Signup to start tracking work & progress
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    required
                    className="pl-10 h-11"
                    placeholder="John Doe"
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    type="email"
                    required
                    className="pl-10 h-11"
                    placeholder="you@company.com"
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
                    className="pl-10 h-11"
                    placeholder="••••••••"
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Role */}
              <div className="space-y-2">
                <Label>Role</Label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <select
                    className="w-full h-11 rounded-md border pl-10"
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value })
                    }
                  >
                    <option value="DEVELOPER">Developer</option>
                    <option value="TEAM_HEAD">Team Head</option>
                    <option value="COMPANY_ADMIN">Company Admin</option>
                  </select>
                </div>
              </div>

              {/* Organization Name */}
              {showOrgInput && (
                <div className="space-y-2">
                  <Label>Organization Name</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <Input
                      required
                      className="pl-10 h-11"
                      placeholder="Your company name"
                      onChange={(e) =>
                        setForm({
                          ...form,
                          organizationName: e.target.value
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {/* Submit */}
              <Button
                disabled={loading}
                className="w-full h-11 rounded-xl font-semibold"
                style={{ backgroundColor: "#1c2c4c" }}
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

              <p className="text-center text-sm text-slate-500">
                Already have an account?{" "}
                <span
                  className="font-semibold cursor-pointer underline"
                  onClick={() => router.push("/login")}
                  style={{ color: "#1c2c4c" }}
                >
                  Login
                </span>
              </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
