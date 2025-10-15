"use client";
import { jobData, relatedJobsData } from "@/services/Constants";
import ContactForm from "./_components/ContactForm";
import JobContent from "./_components/JobContent";
import JobHeader from "./_components/JobHeader";
import JobOverview from "./_components/JobOverview";
import LocationMap from "./_components/Map";
import RelatedJobCard from "./_components/RelatedJob";

const JobDetailsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Job Details</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Job Details */}
          <div className="lg:col-span-2 space-y-6">
            <JobHeader job={jobData} />
            <JobContent job={jobData} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Apply Button */}
            <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30">
              Apply Job
            </button>

            {/* Job Overview */}
            <JobOverview job={jobData} />

            {/* Location Map */}
            <LocationMap />

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>

        {/* Related Jobs */}
        <div className="mt-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Related Jobs</h2>
            <p className="text-gray-600">At eu lobortis pretium tincidunt amet lacus at senean aliguet</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedJobsData.map((job) => (
              <RelatedJobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;