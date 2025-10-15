"use client";
import { StatCard } from "@/services/main";
import { motion } from "framer-motion";

const cardVariants:any = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const StatsCard: React.FC<{ stat: StatCard; index: number }> = ({ stat, index }) => {
  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 group bg-white"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index}
      whileHover={{ scale: 1.03 }}
    >
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-50`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 0.8 }}
      ></motion.div>

      <div className="relative flex items-center justify-between">
        <div>
          <motion.h3
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {stat.value}
          </motion.h3>
          <p className="text-gray-600 font-medium">{stat.label}</p>
        </div>
        <motion.div
          className={`${stat.iconColor} p-4 rounded-2xl text-white shadow-lg`}
          whileHover={{ rotate: 10, scale: 1.15 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {stat.icon}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatsCard;