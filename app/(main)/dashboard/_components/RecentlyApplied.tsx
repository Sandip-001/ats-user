"use client";
import { applicationsData } from "@/services/main";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import ApplicationRow from "./ApplicationRow";

const RecentlyApplied: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const totalPages = Math.ceil(applicationsData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = applicationsData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Recently Applied
        </h2>
        <button className="text-gray-500 hover:text-emerald-500 font-semibold flex items-center gap-2 transition-colors group">
          View all
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto bg-white shadow-sm rounded-xl border border-gray-100">
        <motion.table
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="min-w-full divide-y divide-gray-100"
        >
          {/* Table Head */}
          <thead className="bg-gray-50 text-sm text-gray-600 uppercase">
            <tr>
              <th className="p-4 text-left font-semibold">Job</th>
              <th className="p-4 text-center font-semibold whitespace-nowrap">
                Date Applied
              </th>
              <th className="p-4 text-center font-semibold whitespace-nowrap">
                Status
              </th>
              <th className="p-4 text-center font-semibold">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100">
            {paginatedData.map((application, index) => (
              <ApplicationRow
                key={application.id}
                application={application}
                index={index}
              />
            ))}
          </tbody>
        </motion.table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                currentPage === i + 1
                  ? "bg-emerald-500 text-white shadow-md scale-110"
                  : "border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentlyApplied;
