"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, FileText, Globe, SettingsIcon } from "lucide-react";
import PersonalTab, { tabContentVariants } from "./_components/PersonalTab";
import ProfileTab from "./_components/ProfileTab";
import SocialLinksTab from "./_components/SocialLinksTab";
import AccountSettingsTab from "./_components/AccountSettingsTab";
import { TabType } from "@/services/main";


const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('personal');

  const tabs = [
    { id: 'personal' as TabType, label: 'Personal', icon: User },
    { id: 'profile' as TabType, label: 'Profile', icon: FileText },
    { id: 'social' as TabType, label: 'Social Links', icon: Globe },
    { id: 'account' as TabType, label: 'Account Setting', icon: SettingsIcon }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalTab />;
      case 'profile':
        return <ProfileTab />;
      case 'social':
        return <SocialLinksTab />;
      case 'account':
        return <AccountSettingsTab />;
      default:
        return <PersonalTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Setting</h1>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="border-b mb-8"
        >
          <div className="flex flex-wrap gap-2 md:gap-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 font-semibold transition-colors relative ${
                    isActive 
                      ? 'text-blue-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {renderTabContent()}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SettingsPage;