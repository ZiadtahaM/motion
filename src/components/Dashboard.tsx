import React from "react";
import { motion } from "framer-motion";
import { InteractiveAgentCard } from "./InteractiveAgentCard";
import { StatCard } from "./StatCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 p-8 pt-12 text-slate-50 font-sans selection:bg-purple-500/30">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Motion Command Center
            </h1>
            <p className="text-slate-400 mt-1">Real-time telemetry and control</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-300">System Online</span>
          </motion.div>
        </header>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <StatCard label="Global Requests" value="1.2M" trend={12.5} delay={0.1} />
          <StatCard label="Latency Avg" value="42ms" trend={-4.1} delay={0.2} />
          <StatCard label="Active Agents" value="84" trend={5.2} delay={0.3} />
          <StatCard label="Error Rate" value="0.01%" trend={-1.5} delay={0.4} />
        </motion.div>

        <section>
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg font-semibold text-slate-200 mb-4"
          >
            Active Services
          </motion.h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <InteractiveAgentCard 
              title="Autonomous Loop Guard" 
              icon="zap"
              colorClass="text-purple-400 border-purple-500/30"
              bgClass="bg-purple-600/20"
              defaultActive={true}
            />
            <InteractiveAgentCard 
              title="State Rehydration" 
              icon="server"
              colorClass="text-blue-400 border-blue-500/30"
              bgClass="bg-blue-600/20"
            />
            <InteractiveAgentCard 
              title="Security Scanner" 
              icon="shield"
              colorClass="text-emerald-400 border-emerald-500/30"
              bgClass="bg-emerald-600/20"
            />
            <InteractiveAgentCard 
              title="Telemetry Sink" 
              icon="activity"
              colorClass="text-rose-400 border-rose-500/30"
              bgClass="bg-rose-600/20"
            />
          </motion.div>
        </section>

      </div>
    </div>
  );
}
