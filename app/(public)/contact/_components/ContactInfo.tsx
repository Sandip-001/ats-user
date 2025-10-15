import { ContactInfo } from "@/services/Constants";

// ============ CONTACT INFO CARD COMPONENT ============
const ContactInfoCard: React.FC<{ info: ContactInfo; index: number }> = ({ info, index }) => {
  return (
    <div
      className="flex items-start gap-4 group animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="p-3 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl text-emerald-500 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
        {info.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{info.title}</h3>
        <p className="text-gray-600">{info.content}</p>
      </div>
    </div>
  );
};

export default ContactInfoCard