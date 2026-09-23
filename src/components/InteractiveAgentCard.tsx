import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Server, Shield, Activity } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AgentCardProps {
  title: string;
  icon: "zap" | "server" | "shield" | "activity";
  colorClass: string;
  bgClass: string;
  defaultActive?: boolean;
}

export function InteractiveAgentCard({ title, icon, colorClass, bgClass, defaultActive = false }: AgentCardProps) {
  const [isActive, setIsActive] = useState(defaultActive);

  const IconComponent = {
    zap: Zap,
    server: Server,
    shield: Shield,
    activity: Activity,
  }[icon];

  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      onClick={() => setIsActive(!isActive)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "p-6 rounded-2xl border cursor-pointer select-none",
        "bg-slate-900 border-slate-800 text-white",
        isActive ? "shadow-[0_0_20px_rgba(0,0,0,0.1)]" : ""
      )}
      style={{
        boxShadow: isActive ? "0 20px 25px -5px rgba(124, 58, 237, 0.1)" : "none"
      }}
    >
      <motion.div layout="position" className="flex items-center gap-4">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center border", bgClass, colorClass)}>
          <IconComponent size={20} />
        </div>
        <div>
          <h4 className="font-semibold text-lg">{title}</h4>
          <p className="text-sm text-slate-400">Status: {isActive ? "Active Monitoring" : "Standby"}</p>
        </div>
      </motion.div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-slate-800/80 text-xs text-slate-300 space-y-2 overflow-hidden"
          >
            <div className="flex justify-between">
              <span>Memory Usage:</span>
              <span className="text-emerald-400 font-mono">245 MB</span>
            </div>
            <div className="flex justify-between">
              <span>Dynamic Token Compression:</span>
              <span className="text-purple-400 font-mono">RTK Active (-64%)</span>
            </div>
            <div className="flex justify-between">
              <span>Process ID:</span>
              <span className="text-blue-400 font-mono">PID 9832</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
