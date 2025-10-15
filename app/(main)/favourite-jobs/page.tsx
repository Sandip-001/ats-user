"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Bookmark, Calendar, DollarSign, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { FilterState, favoriteJobsData } from '@/services/main';
import FilterSection from '../applied-jobs/_components/Filter';
import Pagination from '../applied-jobs/_components/Pagination';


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


const FavoriteJobsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    jobType: '',
    status: '',
    location: ''
  });
  const [favoriteJobs, setFavoriteJobs] = useState(favoriteJobsData);
  
  const itemsPerPage = 12;

  const toggleFavorite = (jobId: string) => {
    setFavoriteJobs(prev => 
      prev.map(job => 
        job.id === jobId ? { ...job, isFavorite: !job.isFavorite } : job
      )
    );
  };

  // Filter jobs
  const filteredJobs = useMemo(() => {
    return favoriteJobs.filter(job => {
      if (!job.isFavorite) return false;
      
      const matchesSearch = !filters.search || 
        job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesJobType = !filters.jobType || filters.jobType === 'all' || job.type === filters.jobType;
      
      const matchesStatus = !filters.status || filters.status === 'all' || 
        (filters.status === 'expired' && job.isExpired) ||
        (filters.status === 'active' && !job.isExpired);
      
      const matchesLocation = !filters.location || 
        job.location.toLowerCase().includes(filters.location.toLowerCase());

      return matchesSearch && matchesJobType && matchesStatus && matchesLocation;
    });
  }, [filters, favoriteJobs]);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + itemsPerPage);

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
            Favorite Jobs <span className="text-muted-foreground">({filteredJobs.length})</span>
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
                  <tr className="border-b bg-muted/50">
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Job
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Deadline
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Favorite
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Action
                    </th>
                  </tr>
                </thead>
                <motion.tbody 
                  className="divide-y"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {paginatedJobs.length > 0 ? (
                    paginatedJobs.map((job) => (
                      <motion.tr 
                        key={job.id} 
                        variants={itemVariants}
                        className="hover:bg-muted/50 transition-colors"
                        whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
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
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h3 className="font-bold text-base">
                                  {job.title}
                                </h3>
                                <Badge variant="default">
                                  {job.type}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  <span className="truncate">{job.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="w-4 h-4" />
                                  <span>{job.salary}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            {job.isExpired ? (
                              <Badge variant="destructive" className="gap-1">
                                <AlertCircle className="w-3 h-3" />
                                Deadline Expired
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="gap-1">
                                <Calendar className="w-3 h-3" />
                                {job.deadline}
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            <motion.button
                              onClick={() => toggleFavorite(job.id)}
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                              <Bookmark 
                                className={`w-5 h-5 ${job.isFavorite ? 'fill-current text-yellow-500' : 'text-muted-foreground'}`}
                              />
                            </motion.button>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              {job.isExpired ? (
                                <Button variant="secondary" disabled className="gap-2">
                                  Deadline Expired
                                </Button>
                              ) : (
                                <Button className="gap-2">
                                  Apply Now
                                  <ArrowRight className="w-4 h-4" />
                                </Button>
                              )}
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
                          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                            <Bookmark className="w-10 h-10 text-muted-foreground" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold mb-1">No favorite jobs found</h3>
                            <p className="text-muted-foreground">Try adjusting your filters or add some jobs to favorites</p>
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

export default FavoriteJobsPage;