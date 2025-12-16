import { motion } from "framer-motion";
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
    { Icon: FileText, x: "10%", y: "10%", delay: 0 },
    { Icon: BarChart3, x: "80%", y: "15%", delay: 2 },
    { Icon: CheckCircle2, x: "20%", y: "80%", delay: 4 },
    { Icon: Clock, x: "85%", y: "75%", delay: 1 },
    { Icon: CalendarDays, x: "50%", y: "50%", delay: 3 },
    { Icon: FileText, x: "15%", y: "40%", delay: 5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-slate-400/20"
          initial={{ x: item.x, y: item.y, opacity: 0 }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
          style={{ left: item.x, top: item.y }}
        >
          <item.Icon size={48} />
        </motion.div>
      ))}
    </div>
  );
};