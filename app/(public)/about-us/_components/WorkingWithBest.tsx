import { bestFeatures } from "@/services/Constants";

// ============ WORKING WITH BEST COMPONENT ============
const WorkingWithBest: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-64 bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-gradient-to-br from-emerald-200/20 to-transparent"></div>
              </div>
              <div className="h-48 bg-gradient-to-br from-gray-500 via-gray-600 to-gray-700 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-gradient-to-br from-teal-200/20 to-transparent"></div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-48 bg-gradient-to-br from-gray-600 via-gray-500 to-gray-400 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-gradient-to-br from-emerald-300/20 to-transparent"></div>
              </div>
              <div className="h-64 bg-gradient-to-br from-gray-500 via-gray-600 to-gray-500 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-gradient-to-br from-teal-300/20 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="animate-slide-right">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              We're Only Working<br />With The Best
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Ultricies lacus vitae integer neque in laoreet. Id cursus purus ultricies diam eget dignissim amet faucibus tempor blandit
            </p>

            <div className="grid grid-cols-2 gap-4">
              {bestFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <span className="font-semibold text-gray-900">{feature.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingWithBest