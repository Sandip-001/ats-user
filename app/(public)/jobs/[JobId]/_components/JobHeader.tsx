"use client"
import { JobDetails } from "@/services/Constants";
import { Bookmark, Briefcase, Clock, DollarSign, MapPin } from "lucide-react";
import { useState } from "react";

// ============ JOB HEADER COMPONENT ============
const JobHeader: React.FC<{ job: JobDetails }> = ({ job }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-start justify-between mb-6">
        <span className="text-xs text-emerald-500 bg-emerald-50 px-3 py-1.5 rounded-full font-medium">
          {job.postedTime}
        </span>
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`p-2.5 rounded-lg border transition-all ${
            isBookmarked
              ? 'bg-emerald-50 border-emerald-200 text-emerald-500'
              : 'border-gray-200 text-gray-400 hover:bg-gray-50'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex items-start gap-4 mb-6">
        <div className="text-5xl bg-gradient-to-br from-emerald-100 to-emerald-50 p-4 rounded-xl">
          {job.logo}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {job.title}
          </h1>
          <p className="text-lg text-gray-600">{job.company}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <Briefcase className="w-4 h-4 text-emerald-500" />
          </div>
          <span>{job.category}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <Clock className="w-4 h-4 text-emerald-500" />
          </div>
          <span>{job.type}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <span>{job.salary}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <MapPin className="w-4 h-4 text-emerald-500" />
          </div>
          <span>{job.location}</span>
        </div>
      </div>
    </div>
  );
};

export default JobHeader