"use client";
import { motion } from "framer-motion";
import { userData } from "@/services/main";

const WelcomeHeader: React.FC = () => {
  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Hello, {userData.name}
      </motion.h1>

      <motion.p
        className="text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Here is your daily activities and job alerts
      </motion.p>
    </motion.div>
  );
};

export default WelcomeHeader;