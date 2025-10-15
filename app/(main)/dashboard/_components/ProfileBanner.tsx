"use client";

import { userData } from "@/services/main";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const ProfileBanner: React.FC = () => {
  return (
    <motion.div
      className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 rounded-2xl p-6 md:p-8 shadow-lg mb-8 relative overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* Decorative Background Pattern */}
      <motion.div
        className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMTZjMC0xLjEwNC44OTYtMiAyLTJoNGMxLjEwNCAwIDIgLjg5NiAyIDJ2NGMwIDEuMTA0LS44OTYgMi0yIDJoLTRjLTEuMTA0IDAtMi0uODk2LTItMnYtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* Content Section */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Profile Info */}
        <motion.div
          className="flex items-center gap-4 md:gap-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div
            className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-xl flex-shrink-0"
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {userData.avatar}
          </motion.div>

          <div className="text-white">
            <h3 className="text-xl md:text-2xl font-bold mb-2">
              Your profile editing is not completed.
            </h3>
            <p className="text-red-100 text-sm md:text-base">
              Complete your profile editing & build your custom Resume
            </p>
          </div>
        </motion.div>

        {/* Edit Button */}
        <motion.button
          className="bg-white text-red-500 px-6 py-3 rounded-xl font-bold hover:bg-red-50 transition-all transform shadow-lg flex items-center gap-2 whitespace-nowrap"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.97 }}
        >
          Edit Profile
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProfileBanner;