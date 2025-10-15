import { contactInfoData } from "@/services/Constants";
import ContactInfoCard from "./ContactInfo";

// ============ LEFT CONTENT SECTION COMPONENT ============
const LeftContentSection: React.FC = () => {
  return (
    <div className="space-y-10 animate-slide-right">
      {/* Main Heading */}
      <div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          You Will Grow, You Will Succeed. We Promise That
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Pellentesque arcu facilisis nunc mi proin. Dignissim mattis in lectus tincidunt tincidunt ultrices. Diam convallis morbi pellentesque adipiscing
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="space-y-6">
        {contactInfoData.map((info, index) => (
          <ContactInfoCard key={index} info={info} index={index} />
        ))}
      </div>
    </div>
  );
};

export default LeftContentSection
