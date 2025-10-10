"use client"

import { filterOptions, FilterState } from "@/services/Constants";
import { useState } from "react";
import { Search, MapPin, ChevronDown, X } from 'lucide-react';

// ============ FILTER SIDEBAR COMPONENT ============
const FilterSidebar: React.FC<{
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onClose?: () => void;
}> = ({ filters, setFilters, onClose }) => {
  const [showAllCategories, setShowAllCategories] = useState(false);

  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleJobTypeChange = (type: string) => {
    setFilters(prev => ({
      ...prev,
      jobTypes: prev.jobTypes.includes(type)
        ? prev.jobTypes.filter(t => t !== type)
        : [...prev.jobTypes, type]
    }));
  };

  const handleExperienceChange = (level: string) => {
    setFilters(prev => ({
      ...prev,
      experienceLevels: prev.experienceLevels.includes(level)
        ? prev.experienceLevels.filter(l => l !== level)
        : [...prev.experienceLevels, level]
    }));
  };

  const handleTagToggle = (tag: string) => {
    setFilters(prev => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tag)
        ? prev.selectedTags.filter(t => t !== tag)
        : [...prev.selectedTags, tag]
    }));
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-6 space-y-6 h-fit sticky top-20">
      {onClose && (
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <h3 className="text-lg font-bold text-gray-900">Filters</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Search */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Search by Job Title</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Job title or company"
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Location */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Location</h3>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filters.location}
            onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
          >
            <option value="">Choose city</option>
            <option value="New-York, USA">New York, USA</option>
            <option value="Los-Angeles, USA">Los Angeles, USA</option>
            <option value="Texas, USA">Texas, USA</option>
            <option value="Florida, USA">Florida, USA</option>
            <option value="Boston, USA">Boston, USA</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Category</h3>
        <div className="space-y-2">
          {filterOptions.categories.slice(0, showAllCategories ? undefined : 4).map((cat) => (
            <label key={cat.label} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat.label)}
                  onChange={() => handleCategoryChange(cat.label)}
                  className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 group-hover:text-emerald-500 transition-colors">{cat.label}</span>
              </div>
              <span className="text-xs text-gray-400">{cat.count}</span>
            </label>
          ))}
        </div>
        <button
          onClick={() => setShowAllCategories(!showAllCategories)}
          className="mt-3 w-full py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors"
        >
          {showAllCategories ? 'Show Less' : 'Show More'}
        </button>
      </div>

      {/* Job Type */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Job Type</h3>
        <div className="space-y-2">
          {filterOptions.jobTypes.map((type) => (
            <label key={type.label} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.jobTypes.includes(type.label)}
                  onChange={() => handleJobTypeChange(type.label)}
                  className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 group-hover:text-emerald-500 transition-colors">{type.label}</span>
              </div>
              <span className="text-xs text-gray-400">{type.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Experience Level</h3>
        <div className="space-y-2">
          {filterOptions.experienceLevels.map((level) => (
            <label key={level.label} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.experienceLevels.includes(level.label)}
                  onChange={() => handleExperienceChange(level.label)}
                  className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 group-hover:text-emerald-500 transition-colors">{level.label}</span>
              </div>
              <span className="text-xs text-gray-400">{level.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date Posted */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Date Posted</h3>
        <div className="space-y-2">
          {filterOptions.datePosted.map((date) => (
            <label key={date.label} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="datePosted"
                  checked={filters.datePosted === date.label}
                  onChange={() => setFilters(prev => ({ ...prev, datePosted: date.label }))}
                  className="w-4 h-4 text-emerald-500 border-gray-300 focus:ring-emerald-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 group-hover:text-emerald-500 transition-colors">{date.label}</span>
              </div>
              <span className="text-xs text-gray-400">{date.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Salary</h3>
        <input
          type="range"
          min="0"
          max="100000"
          step="5000"
          value={filters.salaryRange[1]}
          onChange={(e) => setFilters(prev => ({ ...prev, salaryRange: [0, parseInt(e.target.value)] }))}
          className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-medium text-gray-900">Salary $0 - ${filters.salaryRange[1]}</span>
          <button className="px-4 py-1 bg-emerald-500 text-white text-xs font-medium rounded-lg hover:bg-emerald-600 transition-colors">
            Apply
          </button>
        </div>
      </div>

      {/* Tags */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {filterOptions.tags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagToggle(tag)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filters.selectedTags.includes(tag)
                  ? 'bg-emerald-500 text-white'
                  : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar