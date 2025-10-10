import { statsDataHome } from "@/services/Constants";
import { Briefcase, Building2, Users } from "lucide-react";

// Hero Component
const Hero: React.FC = () => {
  return (
    <div className="relative pt-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMS4xMDQuODk2LTIgMi0yaDRjMS4xMDQgMCAyIC44OTYgMiAydjRjMCAxLjEwNC0uODk2IDItMiAyaC00Yy0xLjEwNCAwLTItLjg5Ni0yLTJ2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
          Find Your Dream Job Today!
        </h1>
        <p className="text-xl text-gray-300 mb-12 animate-fade-in-delay">
          Connecting Talent with Opportunity: Your Gateway to Career Success
        </p>

        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {statsDataHome.map((stat, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-emerald-500 p-3 rounded-lg">
                {stat.icon === "briefcase" && (
                  <Briefcase className="w-6 h-6 text-white" />
                )}
                {stat.icon === "users" && (
                  <Users className="w-6 h-6 text-white" />
                )}
                {stat.icon === "building" && (
                  <Building2 className="w-6 h-6 text-white" />
                )}
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">
                  {stat.count}
                </div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;