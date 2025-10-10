import { JobDetails } from "@/services/Constants";
import { Briefcase, Building2, Clock, DollarSign, GraduationCap, MapPin, User } from "lucide-react";

// ============ JOB OVERVIEW COMPONENT ============
const JobOverview: React.FC<{ job: JobDetails }> = ({ job }) => {
  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Job Overview</h3>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <User className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Job Title</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.jobTitle}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Clock className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Job Type</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.jobType}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Briefcase className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Category</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.category}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Building2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Experience</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.experience}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <GraduationCap className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Degree</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.degree}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <DollarSign className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Offered Salary</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.offeredSalary}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <MapPin className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Location</p>
            <p className="text-gray-900 font-semibold">{job.jobOverview.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobOverview
