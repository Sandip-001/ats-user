"use client";

import React from "react";

import Hero from "./_homeComponents/Hero";
import RecentJobs from "./_homeComponents/RecentJobs";
import Categories from "./_homeComponents/Categories";

// Main Homepage Component
const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <Hero />
        <RecentJobs />
        <Categories />
      </main>
    </div>
  );
};

export default Homepage;
