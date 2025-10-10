"use client";

import React, { useEffect, useMemo, useState } from "react";
import { List, Filter as FilterIcon, ChevronDown } from "lucide-react";
import { FilterState, jobsData } from "@/services/Constants";
import FilterSidebar from "./_components/FilterSidebar";
import JobCard from "./_components/JobCard";
import Pagination from "./_components/Pagination";
import TopCompanies from "./_components/TopCompanies";
import { motion } from "framer-motion";

const JobsPage: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    location: "",
    categories: [],
    jobTypes: [],
    experienceLevels: [],
    datePosted: "All",
    salaryRange: [0, 100000],
    selectedTags: [],
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("latest");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const itemsPerPage = 6;

  // close mobile filter when viewport changes to large screens
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 1024) setIsMobileFilterOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // reset to page 1 whenever filters or sort change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortBy]);

  // Filter jobs based on filters
  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      // Search filter
      if (
        filters.search &&
        !job.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !job.company.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Location filter
      if (filters.location && job.location !== filters.location) {
        return false;
      }

      // Category filter
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(job.category)
      ) {
        return false;
      }

      // Job type filter
      if (filters.jobTypes.length > 0 && !filters.jobTypes.includes(job.type)) {
        return false;
      }

      // Experience level filter
      if (
        filters.experienceLevels.length > 0 &&
        !filters.experienceLevels.includes(job.experienceLevel)
      ) {
        return false;
      }

      // Date posted filter
      if (filters.datePosted !== "All") {
        if (filters.datePosted === "Last Hour" && job.postedMinutes > 60)
          return false;
        if (filters.datePosted === "Last 24 Hours" && job.postedMinutes > 1440)
          return false;
        if (filters.datePosted === "Last 7 Days" && job.postedMinutes > 10080)
          return false;
        if (filters.datePosted === "Last 30 Days" && job.postedMinutes > 43200)
          return false;
      }

      // Salary filter
      if (job.salaryMax > filters.salaryRange[1]) {
        return false;
      }

      // Tags
      /*if (filters.selectedTags.length > 0) {
        const hasAll = filters.selectedTags.every((t) => job.tags?.includes(t));
        if (!hasAll) return false;
      }*/

      return true;
    });
  }, [filters]);

  // Sort
  const sortedJobs = useMemo(() => {
    const copy = [...filteredJobs];
    if (sortBy === "latest") {
      return copy.sort((a, b) => b.postedMinutes - a.postedMinutes);
    }
    if (sortBy === "highest") {
      return copy.sort((a, b) => b.salaryMax - a.salaryMax);
    }
    if (sortBy === "oldest") {
      return copy.sort((a, b) => a.postedMinutes - b.postedMinutes);
    }
    return copy;
  }, [filteredJobs, sortBy]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sortedJobs.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = sortedJobs.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
            Jobs
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Find your next opportunity — explore curated jobs from top
            companies.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Top Bar (mobile filter button + sort + results count) */}
        <div className="flex items-center justify-between mb-6 gap-3">
          <div className="flex items-center gap-2">
            {/* Mobile: Filter button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all"
              aria-label="Open filters"
            >
              <FilterIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>

            {/* Results count */}
            <div className="hidden sm:flex items-baseline gap-2">
              <p className="text-sm text-gray-600">Showing</p>
              <p className="text-sm font-semibold text-gray-900">
                {sortedJobs.length}
              </p>
              <p className="text-sm text-gray-600">results</p>
            </div>
          </div>

          {/* Sort control */}
          <div className="flex items-center gap-3 ml-auto">
            <label htmlFor="sort" className="sr-only">
              Sort by
            </label>
            <div className="relative inline-flex items-center">
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-3 pr-8 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="latest">Latest</option>
                <option value="highest">Highest Salary</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-6">
          {/* Sidebar */}
          <aside className="hidden lg:block lg:w-1/4">
            <div className="sticky top-24">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>
          </aside>

          {/* Jobs Section */}
          <main className="flex-1">
            {isMobileFilterOpen && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div
                  className="absolute inset-0 bg-black/30"
                  onClick={() => setIsMobileFilterOpen(false)}
                />
                <div className="absolute left-0 top-0 bottom-0 w-[92%] max-w-sm bg-white p-6 overflow-auto">
                  <FilterSidebar
                    filters={filters}
                    setFilters={setFilters}
                    onClose={() => setIsMobileFilterOpen(false)}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {paginatedJobs.length === 0 ? (
                <div className="col-span-full py-12 text-center">
                  <p className="text-gray-500">
                    No jobs found matching your filters.
                  </p>
                </div>
              ) : (
                paginatedJobs.map((job, idx) => (
                  <JobCard key={job.id} job={job} index={startIndex + idx} />
                ))
              )}
            </div>

            <div className="mt-8">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(p) => setCurrentPage(p)}
              />
            </div>
          </main>
        </div>

        
      </div>

      {/* Top Companies */}
      <div className="mt-12 w-full">
          <TopCompanies />
        </div>
    </div>
  );
};

export default JobsPage;
