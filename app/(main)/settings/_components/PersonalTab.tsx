"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  FileText,
  Link as LinkIcon,
  MoreVertical,
  Trash2,
  Upload,
  Edit,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PersonalFormData, Resume } from "@/services/main";

// ============ FRAMER MOTION VARIANTS ============
const tabContentVariants:any = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.3 }
  },
  exit: { 
    opacity: 0, 
    x: 20,
    transition: { duration: 0.2 }
  }
};

const cardVariants:any = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4 }
  }
};


const PersonalTab: React.FC = () => {
  const [formData, setFormData] = useState<PersonalFormData>({
    fullName: "",
    title: "",
    experience: "",
    education: "",
    website: "",
    profilePicture: null,
  });

  const [resumes, setResumes] = useState<Resume[]>([
    { id: "1", name: "Professional Resume", size: "3.5 MB" },
    { id: "2", name: "Product Designer", size: "4.7 MB" },
    { id: "3", name: "Visual Designer", size: "1.3 MB" },
  ]);

  const handleInputChange = (field: keyof PersonalFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newResume: Resume = {
        id: Date.now().toString(),
        name: file.name.replace(".pdf", ""),
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      };
      setResumes((prev) => [...prev, newResume]);
    }
  };

  const deleteResume = (id: string) => {
    setResumes((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <motion.div
      variants={tabContentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-8"
    >
      {/* Basic Information Section */}
      <motion.div variants={cardVariants}>
        <h2 className="text-xl font-bold mb-6">Basic Information</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Profile Picture Upload */}
          <div className="lg:col-span-3">
            <label className="block text-sm font-semibold mb-2">
              Profile Picture
            </label>
            <Card className="border-2 border-dashed hover:border-blue-400 transition-colors cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-gray-400" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-gray-700">
                      Browse photo{" "}
                      <span className="text-gray-400">or drop here</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      A photo larger than 400 pixels work best. Max photo size 5
                      MB.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form Fields */}
          <div className="lg:col-span-9 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full name
                </label>
                <Input
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Tittle/headline
                </label>
                <Input
                  placeholder="Enter your title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Experience
                </label>
                <Select
                  value={formData.experience}
                  onValueChange={(value) =>
                    handleInputChange("experience", value)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1">0-1 years</SelectItem>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Educations
                </label>
                <Select
                  value={formData.education}
                  onValueChange={(value) =>
                    handleInputChange("education", value)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="highschool">High School</SelectItem>
                    <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                    <SelectItem value="master">Master's Degree</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Personal Website
              </label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  className="pl-10"
                  placeholder="Website url..."
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                />
              </div>
            </div>

            <Button size="lg" className="w-full md:w-auto">
              Save Changes
            </Button>
          </div>
        </div>
      </motion.div>

      {/* CV/Resume Section */}
      <motion.div variants={cardVariants}>
        <h2 className="text-xl font-bold mb-6">Your Cv/Resume</h2>

        {/* Resume List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {resumes.map((resume, index) => (
            <motion.div
              key={resume.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">
                          {resume.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {resume.size}
                        </p>
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2 text-blue-600">
                          <Edit className="w-4 h-4" />
                          Edit Resume
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 text-red-600"
                          onClick={() => deleteResume(resume.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {/* Add CV/Resume Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: resumes.length * 0.1 }}
          >
            <label htmlFor="resume-upload" className="cursor-pointer">
              <Card className="border-2 border-dashed hover:border-blue-400 hover:bg-blue-50/50 transition-all h-full">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full min-h-[100px]">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                    <Upload className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-sm text-center">
                    Add Cv/Resume
                  </h3>
                  <p className="text-xs text-muted-foreground text-center mt-1">
                    Browse file or drop here. only pdf
                  </p>
                </CardContent>
              </Card>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PersonalTab;
export { tabContentVariants, cardVariants };