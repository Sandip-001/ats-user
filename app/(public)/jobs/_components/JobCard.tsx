"use client";

import { Job } from "@/services/Constants";
import { Bookmark, Briefcase, Clock, DollarSign, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

// ============ JOB CARD COMPONENT ============
const JobCard: React.FC<{ job: Job; index: number }> = ({ job, index }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const router = useRouter();

  return (
    <div
      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 animate-slide-up"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-xs text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full">
          {job.postedTime}
        </span>
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`p-2 rounded-lg border transition-all ${
            isBookmarked
              ? "bg-emerald-50 border-emerald-200 text-emerald-500"
              : "border-gray-200 text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Bookmark
            className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`}
          />
        </button>
      </div>

      <div className="flex items-start space-x-4 mb-4">
        <div className="text-4xl bg-gradient-to-br from-emerald-100 to-emerald-50 p-3 rounded-lg">
          {job.logo}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-1 hover:text-emerald-500 transition-colors cursor-pointer">
            {job.title}
          </h3>
          <p className="text-gray-600">{job.company}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Briefcase className="w-4 h-4 text-emerald-500" />
            <span>{job.category}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>{job.type}</span>
          </div>
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-emerald-500" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-emerald-500" />
            <span>{job.location}</span>
          </div>
        </div>

        {/* Show only on large screens */}
        <div className="hidden lg:block">
          <button className="bg-emerald-500 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105 font-medium" onClick={()=> router.push(`/jobs/${job.id}`)}>
            Job Details
          </button>
        </div>
      </div>

      {/* Show only on medium and smaller screens */}
      <div className="block lg:hidden">
        <button className="w-full bg-emerald-500 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105 font-medium" onClick={()=> router.push(`/jobs/${job.id}`)}>
          Job Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;
