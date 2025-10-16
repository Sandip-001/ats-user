"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Mail, ChevronDown, Home, Building2, Briefcase, 
  Phone, Settings, LogOut, X, User, ExternalLink, Menu
} from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/provider';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { menuItems } from '@/services/main';


// ============ FRAMER MOTION VARIANTS ============
const mobileMenuVariants:any = {
  hidden: { 
    x: '100%',
  },
  visible: { 
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30
    }
  },
  exit: { 
    x: '100%',
    transition: {
      duration: 0.2
    }
  }
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
};


const MobileMenu: React.FC<{
  user: any;
  onClose: () => void;
  onLogout: () => void;
  onNavigate: (href: string) => void;
}> = ({ user, onClose, onLogout, onNavigate }) => {
  return (
    <>
      {/* Overlay */}
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Sidebar */}
      <motion.div
        variants={mobileMenuVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b z-10">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-lg font-bold text-gray-900">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <Image
                src={user?.avatar_url ?? '/user.png'}
                alt="Profile"
                width={60}
                height={60}
                className="rounded-full ring-2 ring-white"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full ring-2 ring-white"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 truncate text-lg">{user?.full_name}</p>
              <p className="text-sm text-gray-600 truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="py-4">
          <div className="px-4 mb-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Navigation</p>
          </div>
          
          {menuItems.map((item, index) => (
            <motion.button
              key={item.href}
              onClick={() => {
                onNavigate(item.href);
                onClose();
              }}
              className="w-full flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors text-left border-l-4 border-transparent hover:border-blue-500"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="text-gray-600">{item.icon}</span>
              <span className="text-gray-900 font-medium text-lg">{item.label}</span>
              {item.external && <ExternalLink className="w-4 h-4 ml-auto text-gray-400" />}
            </motion.button>
          ))}
        </div>

        <Separator className="my-4" />

        {/* Account Section */}
        <div className="py-4">
          <div className="px-4 mb-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Account</p>
          </div>
          
          <motion.button
            onClick={() => {
              onNavigate('/settings');
              onClose();
            }}
            className="w-full flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors text-left border-l-4 border-transparent hover:border-blue-500"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Settings className="w-5 h-5 text-gray-600" />
            <span className="text-gray-900 font-medium text-lg">Account Settings</span>
          </motion.button>
        </div>

        {/* Logout Button */}
        <div className="sticky bottom-0 bg-white border-t p-4 mt-auto">
          <Button
            onClick={() => {
              onLogout();
              onClose();
            }}
            variant="destructive"
            size="lg"
            className="w-full justify-center gap-2 font-semibold text-lg py-6"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </Button>
        </div>
      </motion.div>
    </>
  );
};

export default MobileMenu;