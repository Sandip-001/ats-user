"use client";

import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SocialLink, socialPlatforms } from "@/services/main";
import { itemVariants } from "./ProfileTab";


const SocialLinkRow: React.FC<{
  link: SocialLink;
  index: number;
  onUpdate: (id: string, field: 'platform' | 'url', value: string) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}> = ({ link, index, onUpdate, onRemove, canRemove }) => {
  const selectedPlatform = socialPlatforms.find(p => p.value === link.platform);

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      className="space-y-2"
    >
      <label className="block text-sm font-semibold text-gray-700">
        Social Link {index + 1}
      </label>
      
      <div className="flex gap-3 items-start">
        {/* Platform Select */}
        <div className="w-48 flex-shrink-0">
          <Select
            value={link.platform}
            onValueChange={(value) => onUpdate(link.id, 'platform', value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue>
                {selectedPlatform ? (
                  <div className="flex items-center gap-2">
                    <span className={selectedPlatform.color}>{selectedPlatform.icon}</span>
                    <span>{selectedPlatform.label}</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground">Select platform</span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {socialPlatforms.map((platform) => (
                <SelectItem key={platform.value} value={platform.value}>
                  <div className="flex items-center gap-2">
                    <span className={platform.color}>{platform.icon}</span>
                    <span>{platform.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* URL Input */}
        <div className="flex-1">
          <Input
            type="url"
            placeholder="Profile link/url..."
            value={link.url}
            onChange={(e) => onUpdate(link.id, 'url', e.target.value)}
            className="w-full"
          />
        </div>

        {/* Remove Button */}
        {canRemove && (
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(link.id)}
              className="flex-shrink-0 hover:bg-red-50 hover:text-red-600"
            >
              <X className="w-5 h-5" />
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SocialLinkRow;