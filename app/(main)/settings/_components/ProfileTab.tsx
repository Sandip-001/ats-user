"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { ProfileFormData } from "@/services/main";
import RichTextEditor from "./RichTextEditor";


const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const ProfileTab: React.FC = () => {
  const [formData, setFormData] = useState<ProfileFormData>({
    nationality: "",
    dateOfBirth: undefined,
    gender: "",
    maritalStatus: "",
    education: "",
    experience: "",
    biography:"",
  });

  const handleSelectChange = (field: keyof ProfileFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (date: Date | undefined) => {
    setFormData((prev) => ({ ...prev, dateOfBirth: date }));
  };

  const handleBiographyChange = (value: string) => {
    setFormData((prev) => ({ ...prev, biography: value }));
  };

  const handleSaveChanges = () => {
    console.log("Profile data saved:", formData);
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return "dd/mm/yyyy";
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Form Fields Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Nationality */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Nationality
          </label>
          <Select
            value={formData.nationality}
            onValueChange={(value) => handleSelectChange("nationality", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="canada">Canada</SelectItem>
              <SelectItem value="australia">Australia</SelectItem>
              <SelectItem value="india">India</SelectItem>
              <SelectItem value="bangladesh">Bangladesh</SelectItem>
              <SelectItem value="pakistan">Pakistan</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Date of Birth
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-between text-left font-normal"
              >
                <span
                  className={
                    formData.dateOfBirth
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }
                >
                  {formatDate(formData.dateOfBirth)}
                </span>
                <CalendarIcon className="w-4 h-4 text-muted-foreground" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.dateOfBirth}
                onSelect={handleDateChange}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-semibold mb-2">Gender</label>
          <Select
            value={formData.gender}
            onValueChange={(value) => handleSelectChange("gender", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
              <SelectItem value="prefer-not">Prefer not to say</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Marital Status */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Marital Status
          </label>
          <Select
            value={formData.maritalStatus}
            onValueChange={(value) =>
              handleSelectChange("maritalStatus", value)
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">Single</SelectItem>
              <SelectItem value="married">Married</SelectItem>
              <SelectItem value="divorced">Divorced</SelectItem>
              <SelectItem value="widowed">Widowed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Education */}
        <div>
          <label className="block text-sm font-semibold mb-2">Education</label>
          <Select
            value={formData.education}
            onValueChange={(value) => handleSelectChange("education", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="highschool">High School</SelectItem>
              <SelectItem value="associate">Associate Degree</SelectItem>
              <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
              <SelectItem value="master">Master's Degree</SelectItem>
              <SelectItem value="phd">PhD</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-semibold mb-2">Experience</label>
          <Select
            value={formData.experience}
            onValueChange={(value) => handleSelectChange("experience", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-1">0-1 years</SelectItem>
              <SelectItem value="1-2">1-2 years</SelectItem>
              <SelectItem value="2-5">2-5 years</SelectItem>
              <SelectItem value="5-10">5-10 years</SelectItem>
              <SelectItem value="10+">10+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* Biography */}
      <motion.div variants={itemVariants} className="space-y-2">
        <label className="block text-sm font-semibold mb-2">Biography</label>
        <RichTextEditor
          value={formData.biography}
          onChange={handleBiographyChange}
        />
      </motion.div>

      {/* Save Button */}
      <motion.div variants={itemVariants}>
        <Button
          size="lg"
          onClick={handleSaveChanges}
          className="w-full md:w-auto"
        >
          Save Changes
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default ProfileTab;

export {containerVariants, itemVariants};
