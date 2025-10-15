"use client"
import { statsData } from "@/services/main";
import ProfileBanner from "./_components/ProfileBanner";
import WelcomeHeader from "./_components/WelcomeHeader";
import StatsCard from "./_components/StatsCard";
import RecentlyApplied from "./_components/RecentlyApplied";

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <WelcomeHeader />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {statsData.map((stat, index) => (
            <StatsCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>

        {/* Profile Banner */}
        <ProfileBanner />

        {/* Recently Applied Section */}
        <RecentlyApplied />
      </div>
    </div>
  );
};

export default DashboardPage;