import { companiesData } from "@/services/Constants";

// ============ TOP COMPANIES COMPONENT ============
const TopCompanies: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Company</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            At eu lobortis pretium tincidunt amet lacus at senean aliguet. Blandit a massa elementum id et.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companiesData.map((company, index) => (
            <div
              key={company.id}
              className="bg-white rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border border-gray-100 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4 transform hover:scale-110 transition-transform">
                {company.logo}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{company.name}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{company.description}</p>
              <p className="text-emerald-500 font-medium text-sm">{company.openJobs}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCompanies