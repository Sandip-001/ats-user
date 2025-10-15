"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Eye, EyeOff, Briefcase, AlertCircle } from 'lucide-react';

// Import shadcn UI components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import {
  Alert,
  AlertDescription,
} from '@/components/ui/alert';
import { containerVariants, itemVariants } from './ProfileTab';
import { ContactInfo, countries, JobAlerts, notificationOptions, NotificationSettings, PasswordData } from '@/services/main';
import { toast } from 'sonner';


// ============ SECTION COMPONENT ============
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <motion.div variants={itemVariants} className="space-y-4">
    <h2 className="text-xl font-bold text-gray-900">{title}</h2>
    {children}
  </motion.div>
);

// ============ MAIN ACCOUNT SETTINGS COMPONENT ============
const AccountSettingsTab: React.FC = () => {
  // Contact Info State
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    mapLocation: '',
    countryCode: '+880',
    phoneNumber: '',
    email: ''
  });

  // Job Alerts State
  const [jobAlerts, setJobAlerts] = useState<JobAlerts>({
    role: '',
    location: ''
  });

  // Notification State
  const [notifications, setNotifications] = useState<NotificationSettings>(
    notificationOptions.reduce((acc, option) => ({
      ...acc,
      [option.id]: option.defaultChecked
    }), {})
  );

  // Privacy State
  const [profilePrivacy, setProfilePrivacy] = useState(true);
  const [resumePrivacy, setResumePrivacy] = useState(false);

  // Password State
  const [passwordData, setPasswordData] = useState<PasswordData>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  // Handlers
  const handleContactInfoChange = (field: keyof ContactInfo, value: string) => {
    setContactInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleJobAlertsChange = (field: keyof JobAlerts, value: string) => {
    setJobAlerts(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationToggle = (id: string) => {
    setNotifications(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePasswordChange = (field: keyof PasswordData, value: string) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
  };

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSaveContactInfo = () => {
    console.log('Contact info saved:', contactInfo);
    toast.success('Contact information updated successfully!');
  };

  const handleSaveJobAlerts = () => {
    console.log('Job alerts saved:', jobAlerts);
    toast.success('Job alerts updated successfully!');
  };

  const handleSavePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New password and confirm password do not match!');
      return;
    }
    console.log('Password changed');
    toast.success('Password changed successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone.'
    );
    if (confirmed) {
      console.log('Account deleted');
      toast.success('Account deletion initiated. You will receive a confirmation email.');
    }
  };

  const selectedCountry = countries.find(c => c.code === contactInfo.countryCode);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Contact Info Section */}
      <Section title="Contact Info">
        <div className="space-y-4">
          {/* Map Location */}
          <div>
            <label className="block text-sm font-semibold mb-2">Map Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Enter your location"
                value={contactInfo.mapLocation}
                onChange={(e) => handleContactInfoChange('mapLocation', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold mb-2">Phone</label>
            <div className="flex gap-2">
              <Select
                value={contactInfo.countryCode}
                onValueChange={(value) => handleContactInfoChange('countryCode', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      <span>{selectedCountry?.flag}</span>
                      <span>{selectedCountry?.code}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      <div className="flex items-center gap-2">
                        <span>{country.flag}</span>
                        <span>{country.code}</span>
                        <span className="text-xs text-muted-foreground">{country.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                placeholder="Phone number..."
                value={contactInfo.phoneNumber}
                onChange={(e) => handleContactInfoChange('phoneNumber', e.target.value)}
                className="flex-1"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="email"
                placeholder="Email address"
                value={contactInfo.email}
                onChange={(e) => handleContactInfoChange('email', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Button onClick={handleSaveContactInfo}>Save Changes</Button>
        </div>
      </Section>

      <Separator />

      {/* Notification Section */}
      <Section title="Notification">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notificationOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={option.id}
                checked={notifications[option.id]}
                onCheckedChange={() => handleNotificationToggle(option.id)}
              />
              <label
                htmlFor={option.id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </Section>

      <Separator />

      {/* Job Alerts Section */}
      <Section title="Job Alerts">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Role</label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Your job roles"
                value={jobAlerts.role}
                onChange={(e) => handleJobAlertsChange('role', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="City, state, country name"
                value={jobAlerts.location}
                onChange={(e) => handleJobAlertsChange('location', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
        <Button onClick={handleSaveJobAlerts}>Save Changes</Button>
      </Section>

      <Separator />

      {/* Privacy Settings Section */}
      <Section title="Privacy Settings">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Privacy */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Profile Privacy</h3>
              <p className="text-sm text-muted-foreground">
                {profilePrivacy ? (
                  <span className="text-blue-600">YES - Your profile is public now</span>
                ) : (
                  <span className="text-gray-600">NO - Your profile is private now</span>
                )}
              </p>
            </div>
            <Switch
              checked={profilePrivacy}
              onCheckedChange={setProfilePrivacy}
            />
          </div>

          {/* Resume Privacy */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Resume Privacy</h3>
              <p className="text-sm text-muted-foreground">
                {resumePrivacy ? (
                  <span className="text-blue-600">YES - Your resume is public now</span>
                ) : (
                  <span className="text-red-600">NO - Your resume is private now</span>
                )}
              </p>
            </div>
            <Switch
              checked={resumePrivacy}
              onCheckedChange={setResumePrivacy}
            />
          </div>
        </div>
      </Section>

      <Separator />

      {/* Change Password Section */}
      <Section title="Change Password">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-semibold mb-2">Current Password</label>
            <div className="relative">
              <Input
                type={showPasswords.current ? 'text' : 'password'}
                placeholder="Password"
                value={passwordData.currentPassword}
                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('current')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-semibold mb-2">New Password</label>
            <div className="relative">
              <Input
                type={showPasswords.new ? 'text' : 'password'}
                placeholder="Password"
                value={passwordData.newPassword}
                onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('new')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold mb-2">Confirm Password</label>
            <div className="relative">
              <Input
                type={showPasswords.confirm ? 'text' : 'password'}
                placeholder="Password"
                value={passwordData.confirmPassword}
                onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('confirm')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
        <Button onClick={handleSavePassword}>Save Changes</Button>
      </Section>

      <Separator />

      {/* Delete Account Section */}
      <Section title="Delete Your Account">
        <Alert variant="destructive" className="bg-red-50 border-red-200">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm text-gray-700">
            If you delete your Jobpilot account, you will no longer be able to get information
            about the matched jobs, following employers, and job alert, shortlisted jobs and
            more. You will be abandoned from all the services of Jobpilot.com.
          </AlertDescription>
        </Alert>
        <Button
          variant="destructive"
          onClick={handleDeleteAccount}
          className="gap-2"
        >
          <AlertCircle className="w-4 h-4" />
          Close Account
        </Button>
      </Section>
    </motion.div>
  );
};

export default AccountSettingsTab;