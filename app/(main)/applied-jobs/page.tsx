"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, DollarSign, Filter, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import FilterSection from './_components/Filter';
import Pagination from './_components/Pagination';
import { FilterState, jobsData } from '@/services/main';

const containerVariants:any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants:any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

const AppliedJobsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    jobType: '',
    status: '',
    location: ''
  });
  
  const itemsPerPage = 6;

  // Filter jobs
  const filteredJobs = useMemo(() => {
    return jobsData.filter(job => {
      const matchesSearch = !filters.search || 
        job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesJobType = !filters.jobType || job.type === filters.jobType;
      const matchesStatus = !filters.status || job.status === filters.status;
      const matchesLocation = !filters.location || 
        job.location.toLowerCase().includes(filters.location.toLowerCase());

      return matchesSearch && matchesJobType && matchesStatus && matchesLocation;
    });
  }, [filters]);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Applied Jobs <span className="text-gray-400">({filteredJobs.length})</span>
          </h1>
        </motion.div>

        {/* Filters */}
        <FilterSection 
          filters={filters} 
          setFilters={setFilters} 
          totalResults={filteredJobs.length}
        />

        {/* Jobs Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                      Jobs
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-600 uppercase tracking-wider">
                      Date Applied
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-600 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <motion.tbody 
                  className="divide-y divide-gray-100"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {paginatedJobs.length > 0 ? (
                    paginatedJobs.map((job) => (
                      <motion.tr 
                        key={job.id} 
                        variants={itemVariants}
                        className="hover:bg-gray-50 transition-colors"
                        whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              className={`w-14 h-14 ${job.logoColor} rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              transition={{ type: 'spring', stiffness: 300 }}
                            >
                              {job.logo}
                            </motion.div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-gray-900 text-base">
                                  {job.title}
                                </h3>
                                <Badge variant="default">
                                  {job.type}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-gray-600">
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4 text-gray-400" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="w-4 h-4 text-gray-400" />
                                  <span>{job.salary}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-sm text-gray-600">
                          {job.dateApplied}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            <Badge variant="success" className="gap-1">
                              <CheckCircle className="w-4 h-4" />
                              {job.status}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Button size="default">
                                View Details
                              </Button>
                            </motion.div>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-16 text-center">
                        <motion.div 
                          className="flex flex-col items-center gap-4"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                            <Filter className="w-10 h-10 text-gray-400" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">No jobs found</h3>
                            <p className="text-gray-500">Try adjusting your filters to see more results</p>
                          </div>
                        </motion.div>
                      </td>
                    </tr>
                  )}
                </motion.tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
};

export default AppliedJobsPage;