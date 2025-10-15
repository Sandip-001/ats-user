"use client";
import { motion } from "framer-motion";
import { Application } from "@/services/main";
import { CheckCircle, DollarSign, MapPin } from "lucide-react";

const ApplicationRow: React.FC<{ application: Application; index: number }> = ({
  application,
  index,
}) => {
  return (
    <motion.tr
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: "easeOut",
      }}
      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
    >
      {/* Job Info */}
      <td className="p-4 flex items-center gap-3">
        <div
          className={`w-12 h-12 ${application.logoColor} rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm`}
        >
          {application.logo}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {application.jobTitle}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{application.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <span>{application.salary}</span>
            </div>
          </div>
        </div>
      </td>

      {/* Date Applied */}
      <td className="p-4 text-gray-600 text-sm text-center whitespace-nowrap">
        {application.dateApplied}
      </td>

      {/* Status */}
      <td className="p-4 text-center whitespace-nowrap">
        <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold text-sm">
          <CheckCircle className="w-4 h-4" />
          {application.status}
        </span>
      </td>

      {/* Action */}
      <td className="p-4 text-center">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-sm text-sm">
          View Details
        </button>
      </td>
    </motion.tr>
  );
};

export default ApplicationRow;
