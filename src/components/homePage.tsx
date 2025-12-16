"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import axios from "axios";
import { 
  LayoutDashboard, 
  LogIn, 
  LogOut,
  ChevronRight, 
  Users, 
  ShieldCheck, 
  Code2, 
  ArrowRight,
  BarChart3,
  FileText,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";

// --- Animated Background Icons (Visuals) ---
const FloatingIcons = () => {
  const icons = [
    { Icon: LayoutDashboard, x: "10%", y: "15%", delay: 0 },
    { Icon: Users, x: "80%", y: "10%", delay: 2 },
    { Icon: FileText, x: "20%", y: "80%", delay: 4 },
    { Icon: BarChart3, x: "85%", y: "70%", delay: 1 },
    { Icon: Code2, x: "50%", y: "50%", delay: 3 },
    { Icon: CheckCircle2, x: "15%", y: "40%", delay: 5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-slate-400/10"
          initial={{ x: item.x, y: item.y, opacity: 0 }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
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

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // --- Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  /* ---------------- Check Auth Logic ---------------- */
  useEffect(() => {
    async function checkAuth() {
      try {
        await axios.get("/api/auth/me", { withCredentials: true });
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  /* ---------------- Logout Logic ---------------- */
  async function handleLogout() {
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });
      setIsAuthenticated(false);
      // Optional: Redirect to home or refresh to clear any cached states
      window.location.href = "/"; 
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  // Prevent hydration mismatch or flash of content
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1a30] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500 h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1c2c4c] to-[#0f1a30] text-white selection:bg-blue-500/30 overflow-hidden">
      
      {/* Background Animation */}
      <FloatingIcons />

      {/* --- Navbar --- */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10">
            <LayoutDashboard size={24} className="text-blue-400" />
          </div>
          <span>DailyFlow</span>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            // LOGGED IN STATE
            <>
              <Link href="/dashboard">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6 shadow-lg shadow-blue-900/20">
                  Dashboard
                </Button>
              </Link>
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-slate-300 hover:text-red-400 hover:bg-white/10"
              >
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </>
          ) : (
            // LOGGED OUT STATE
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/10">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6 shadow-lg shadow-blue-900/20">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <main className="relative z-10 flex flex-col items-center justify-center px-4 pt-20 pb-32 text-center max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              v2.0 Now Live
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-400"
          >
            Work Tracking, <br />
            <span className="text-blue-400">Simplified.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            The role-based daily reporting system for modern teams. 
            Admins oversee progress, Team Heads assign tasks, and Developers log updates.
          </motion.p>

          {/* Action Buttons (Conditional) */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            {isAuthenticated ? (
               // LOGGED IN CTA
               <Link href="/dashboard">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-[#1c2c4c] hover:bg-slate-100 font-semibold shadow-xl shadow-white/5 transition-transform hover:scale-105">
                    <LayoutDashboard className="mr-2 h-5 w-5" /> Go to Dashboard
                  </Button>
               </Link>
            ) : (
               // LOGGED OUT CTA
               <>
                 <Link href="/login">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-[#1c2c4c] hover:bg-slate-100 font-semibold shadow-xl shadow-white/5 transition-transform hover:scale-105">
                      <LogIn className="mr-2 h-5 w-5" /> Login
                    </Button>
                 </Link>

                 <Link href="/signup">
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/20 text-white bg-white/5 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm transition-transform hover:scale-105">
                      Create Account <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                 </Link>
               </>
            )}
          </motion.div>
        </motion.div>

        {/* --- Feature Cards --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6 mt-24 w-full"
        >
          <FeatureCard 
            icon={<ShieldCheck className="text-purple-400" size={32} />}
            title="For Admins"
            desc="Manage teams, assign heads, and view company-wide analytics."
            color="group-hover:border-purple-500/50"
          />
          <FeatureCard 
            icon={<Users className="text-blue-400" size={32} />}
            title="For Team Heads"
            desc="Assign tasks to developers and review daily status reports."
            color="group-hover:border-blue-500/50"
          />
          <FeatureCard 
            icon={<Code2 className="text-emerald-400" size={32} />}
            title="For Developers"
            desc="Focus on code. View assigned tasks and submit daily logs in seconds."
            color="group-hover:border-emerald-500/50"
          />
        </motion.div>
      </main>

      {/* --- Footer --- */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0f1a30]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2025 DailyFlow. All rights reserved.</p>
          <div className="flex gap-6 mt-2 md:mt-0">
             <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
             <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
             <span className="hover:text-white cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Component for Feature Cards
function FeatureCard({ icon, title, desc, color }: any) {
  return (
    <div className={`group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 ${color}`}>
      <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit border border-white/5">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed">
        {desc}
      </p>
      <div className="mt-4 flex items-center text-sm font-medium text-white/40 group-hover:text-white transition-colors">
        Learn more <ArrowRight size={14} className="ml-1" />
      </div>
    </div>
  );
}