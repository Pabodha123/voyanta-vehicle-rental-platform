import React from 'react';
import { motion } from 'framer-motion';
import { BoxIcon } from 'lucide-react';
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: BoxIcon;
  trend?: string;
  trendUp?: boolean;
  color?: 'blue' | 'green' | 'amber' | 'red';
}
export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  trendUp = true,
  color = 'blue'
}) => {
  const colorMap = {
    blue: 'text-accent-light bg-accent-blue/10 border-accent-blue/20',
    green: 'text-status-success bg-status-success/10 border-status-success/20',
    amber: 'text-status-warning bg-status-warning/10 border-status-warning/20',
    red: 'text-status-error bg-status-error/10 border-status-error/20'
  };
  return (
    <motion.div
      whileHover={{
        y: -2
      }}
      className="glass-panel rounded-2xl p-6 flex flex-col">
      
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl border ${colorMap[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend &&
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-status-success/10 text-status-success' : 'bg-status-error/10 text-status-error'}`}>
          
            {trendUp ? '+' : '-'}
            {trend}
          </span>
        }
      </div>
      <div>
        <p className="text-silver text-sm font-medium mb-1">{title}</p>
        <h4 className="text-2xl font-bold text-white">{value}</h4>
      </div>
    </motion.div>);

};