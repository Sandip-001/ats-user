"use client"

import { MapPin } from "lucide-react";
import ContactForm from "./_components/ContactForm";
import HeroSection from "./_components/HeroSection";
import LeftContentSection from "./_components/LeftContent";

const ContactUsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <HeroSection />

      {/* Main Content Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column - Content */}
            <LeftContentSection />

            {/* Right Column - Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-4 shadow-xl overflow-hidden">
            <div className="w-full h-96 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-8 left-8 w-32 h-32 bg-emerald-300 rounded-full blur-3xl"></div>
                <div className="absolute bottom-8 right-8 w-40 h-40 bg-teal-300 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-200 rounded-full blur-3xl"></div>
              </div>
              
              {/* Map Placeholder Content */}
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-500 rounded-full mb-4 shadow-xl">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Location</h3>
                <p className="text-gray-700 font-medium">19 North Road Piscataway, NY 08854</p>
                <button className="mt-4 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-semibold">
                  View on Map
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default ContactUsPage;