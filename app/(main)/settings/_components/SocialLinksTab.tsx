"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SocialLink } from "@/services/main";
import { useState } from "react";
import SocialLinkRow from "./SocialLinksRow";
import { containerVariants } from "./ProfileTab";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SocialLinksTab: React.FC = () => {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    { id: '1', platform: '', url: '' }
  ]);

  // Add new social link
  const addSocialLink = () => {
    const newLink: SocialLink = {
      id: Date.now().toString(),
      platform: '',
      url: ''
    };
    setSocialLinks(prev => [...prev, newLink]);
  };

  // Remove social link
  const removeSocialLink = (id: string) => {
    if (socialLinks.length > 1) {
      setSocialLinks(prev => prev.filter(link => link.id !== id));
    }
  };

  // Update social link
  const updateSocialLink = (id: string, field: 'platform' | 'url', value: string) => {
    setSocialLinks(prev =>
      prev.map(link =>
        link.id === id ? { ...link, [field]: value } : link
      )
    );
  };

  // Save changes
  const handleSaveChanges = () => {
    const validLinks = socialLinks.filter(link => link.platform && link.url);
    console.log('Social links saved:', validLinks);
    
    if (validLinks.length === 0) {
      toast.error('Please add at least one social link with platform and URL');
      return;
    }
    
    toast.success('Social links saved successfully!');
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Social Links List */}
      <AnimatePresence mode="popLayout">
        {socialLinks.map((link, index) => (
          <SocialLinkRow
            key={link.id}
            link={link}
            index={index}
            onUpdate={updateSocialLink}
            onRemove={removeSocialLink}
            canRemove={socialLinks.length > 1}
          />
        ))}
      </AnimatePresence>

      {/* Add New Social Link Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Button
          variant="outline"
          onClick={addSocialLink}
          className="w-full border-2 border-dashed hover:border-blue-400 hover:bg-blue-50 transition-all py-6 group"
        >
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="w-5 h-5 text-blue-600 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-semibold text-gray-700">Add New Social Link</span>
          </motion.div>
        </Button>
      </motion.div>

      {/* Save Changes Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          size="lg"
          onClick={handleSaveChanges}
          className="w-full md:w-auto"
        >
          Save Changes
        </Button>
      </motion.div>

      {/* Info Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-sm text-muted-foreground"
      >
        Add your social media profiles to help employers connect with you. You can add multiple platforms.
      </motion.p>
    </motion.div>
  );
};

export default SocialLinksTab;