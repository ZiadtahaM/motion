import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  trend: number;
  delay?: number;
}

export function StatCard({ label, value, trend, delay = 0 }: StatCardProps) {
  const isPositive = trend >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="p-5 bg-slate-900 border border-slate-800 rounded-xl flex flex-col justify-between"
    >
      <span className="text-slate-400 text-sm font-medium">{label}</span>
      <div className="flex items-end justify-between mt-4">
        <span className="text-3xl font-bold text-white">{value}</span>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(trend)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
