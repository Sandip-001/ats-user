import { jobsData } from "@/services/Constants";
import { Bookmark, Briefcase, ChevronRight, Clock, DollarSign, MapPin } from "lucide-react";
import { useState } from "react";

// Recent Jobs Component
const RecentJobs: React.FC = () => {
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());

  const toggleBookmark = (jobId: string) => {
    setBookmarked((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Recent Jobs Available
            </h2>
            <p className="text-gray-600">
              At eu lobortis pretium tincidunt amet lacus at senean aliguet...
            </p>
          </div>
          <a
            href="#"
            className="text-emerald-500 font-semibold hover:text-emerald-600 flex items-center space-x-1 group"
          >
            <span>View all</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="space-y-4">
          {jobsData.map((job, index) => (
            <div
              key={job.id}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-4">
                <span className="text-xs text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full whitespace-nowrap">
                  {job.postedTime}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="text-4xl bg-gradient-to-br from-emerald-100 to-emerald-50 p-3 rounded-lg">
                    {job.logo}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1 hover:text-emerald-500 transition-colors cursor-pointer">
                          {job.title}
                        </h3>
                        <p className="text-gray-600">{job.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-4">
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
                  </div>
                </div>

                <div className="flex items-center justify-between space-x-3">
                  <button
                    onClick={() => toggleBookmark(job.id)}
                    className={`p-2 rounded-lg border transition-all ${
                      bookmarked.has(job.id)
                        ? "bg-emerald-50 border-emerald-200 text-emerald-500"
                        : "border-gray-200 text-gray-400 hover:bg-gray-50"
                    }`}
                  >
                    <Bookmark
                      className={`w-5 h-5 ${
                        bookmarked.has(job.id) ? "fill-current" : ""
                      }`}
                    />
                  </button>
                  <button className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105 whitespace-nowrap">
                    Job Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentJobs