"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  ClipboardList,
  CheckCircle,
  Clock,
  Briefcase,
} from "lucide-react";

const ICONS = [
  { Icon: BarChart3, left: "10%", top: "20%", delay: 0 },
  { Icon: Users, left: "80%", top: "15%", delay: 1 },
  { Icon: ClipboardList, left: "20%", top: "75%", delay: 2 },
  { Icon: CheckCircle, left: "85%", top: "70%", delay: 3 },
  { Icon: Clock, left: "50%", top: "45%", delay: 4 },
  { Icon: Briefcase, left: "15%", top: "45%", delay: 5 },
];

export default function AuthBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-[#1c2c4c] overflow-hidden flex items-center justify-center px-4">
      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#223a66] via-[#1c2c4c] to-[#0f1a30]" />

      {/* Floating Icons */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {ICONS.map(({ Icon, left, top, delay }, i) => (
          <motion.div
            key={i}
            className="absolute text-white/25 drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]"
            style={{ left, top }}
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

      {/* Page Content */}
      <div className="relative z-20 w-full max-w-6xl">{children}</div>
    </div>
  );
}
