import { JobDetails } from "@/services/Constants";
import { CheckCircle, Facebook, Twitter, Linkedin, } from "lucide-react";

// ============ JOB CONTENT COMPONENT ============
const JobContent: React.FC<{ job: JobDetails }> = ({ job }) => {
  return (
    <div className="space-y-6">
      {/* Job Description */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          {job.description.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Key Responsibilities */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Key Responsibilities</h2>
        <div className="space-y-4">
          {job.responsibilities.map((responsibility, index) => (
            <div key={index} className="flex items-start gap-3 group">
              <div className="mt-0.5">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-gray-600 leading-relaxed flex-1">{responsibility}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Professional Skills */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Professional Skills</h2>
        <div className="space-y-4">
          {job.skills.map((skill, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="mt-0.5">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-gray-600 leading-relaxed flex-1">{skill}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Tags:</h3>
        <div className="flex flex-wrap gap-2">
          {job.tags.map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-emerald-50 text-emerald-600 text-sm font-medium rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Share Job */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Share Job:</h3>
        <div className="flex items-center gap-3">
          <button className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-110">
            <Facebook className="w-5 h-5" />
          </button>
          <button className="p-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-all transform hover:scale-110">
            <Twitter className="w-5 h-5" />
          </button>
          <button className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all transform hover:scale-110">
            <Linkedin className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobContent
