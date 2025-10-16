"use client";
import React, {  } from 'react';
import { motion } from 'framer-motion';
import { Settings, LogOut, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { menuItems } from '@/services/main';


// ============ FRAMER MOTION VARIANTS ============
const dropdownVariants:any = {
  hidden: { 
    opacity: 0, 
    scale: 0.95,
    y: -10
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: 'easeOut'
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    y: -10,
    transition: {
      duration: 0.15,
      ease: 'easeIn'
    }
  }
};

const ProfileDropdown: React.FC<{
  user: any;
  onLogout: () => void;
  onNavigate: (href: string) => void;
}> = ({ user, onLogout, onNavigate }) => {
  return (
    <motion.div
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute right-0 top-14 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden z-50"
    >
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Image
              src={user?.avatar_url ?? '/user.png'}
              alt="Profile"
              width={50}
              height={50}
              className="rounded-full ring-2 ring-white"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 truncate">{user?.full_name}</p>
            <p className="text-sm text-gray-600 truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-2">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.href}
            onClick={() => onNavigate(item.href)}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
            whileHover={{ x: 4 }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <span className="text-gray-600">{item.icon}</span>
            <span className="text-gray-900 font-medium">{item.label}</span>
            {item.external && <ExternalLink className="w-4 h-4 ml-auto text-gray-400" />}
          </motion.button>
        ))}
      </div>

      <Separator />

      {/* User Section */}
      <div className="py-2">
        <div className="px-4 py-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Account</p>
        </div>
        
        <motion.button
          onClick={() => onNavigate('/settings')}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
          whileHover={{ x: 4 }}
        >
          <Settings className="w-5 h-5 text-gray-600" />
          <span className="text-gray-900 font-medium">Account Settings</span>
        </motion.button>
      </div>

      <Separator />

      {/* Logout Button */}
      <div className="p-3">
        <Button
          onClick={onLogout}
          variant="destructive"
          className="w-full justify-center gap-2 font-semibold"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </motion.div>
  );
};

export default ProfileDropdown