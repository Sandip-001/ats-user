
import { 
  Briefcase, Bookmark, Bell,
  LayoutDashboard,
  Settings,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Youtube,
  Globe,
  Home,
  Building2,
  Phone
} from 'lucide-react';
import path from 'path';



//Sidebar Options

export const SidebarOptions = [
  {
    name: "Overview",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Applied Jobs",
    icon: Briefcase,
    path: "/applied-jobs",
  },
  {
    name: "Favorite Jobs",
    icon: Bookmark,
    path: "/favourite-jobs",
  },
  {
    name: "Job Alerts",
    icon: Bell,
    path: "/job-alerts",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  }
  
];


// ============ TYPES ============
export interface MenuItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  external?: boolean;
}

// ============ MENU DATA ============
export const menuItems: MenuItem[] = [
  { icon: <Home className="w-5 h-5" />, label: 'Home', href: '/' },
  { icon: <Building2 className="w-5 h-5" />, label: 'About Us', href: '/about-us' },
  { icon: <Briefcase className="w-5 h-5" />, label: 'Jobs', href: '/jobs' },
  { icon: <Phone className="w-5 h-5" />, label: 'Contact Us', href: '/contact' },
];



//Dashboard Page
// ============ TYPES ============
export interface StatCard {
  id: string;
  value: string;
  label: string;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
}

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  logo: string;
  logoColor: string;
  type: string;
  typeColor: string;
  location: string;
  salary: string;
  dateApplied: string;
  status: 'Active' | 'Pending' | 'Rejected';
}

// ============ DUMMY DATA ============
export const userData = {
  name: 'Esther Howard',
  email: 'esther.howard@example.com',
  avatar: '👤'
};

export const statsData: StatCard[] = [
  {
    id: '1',
    value: '589',
    label: 'Applied Jobs',
    icon: <Briefcase className="w-7 h-7" />,
    bgColor: 'from-blue-50 to-blue-100',
    iconColor: 'bg-blue-500'
  },
  {
    id: '2',
    value: '238',
    label: 'Favorite Jobs',
    icon: <Bookmark className="w-7 h-7" />,
    bgColor: 'from-amber-50 to-amber-100',
    iconColor: 'bg-amber-500'
  },
  {
    id: '3',
    value: '574',
    label: 'Job Alerts',
    icon: <Bell className="w-7 h-7" />,
    bgColor: 'from-emerald-50 to-emerald-100',
    iconColor: 'bg-emerald-500'
  }
];

export const applicationsData: Application[] = [
  {
    id: '1',
    jobTitle: 'Networking Engineer',
    company: 'Upwork',
    logo: '🟢',
    logoColor: 'bg-green-500',
    type: 'Remote',
    typeColor: 'bg-blue-100 text-blue-600',
    location: 'Washington',
    salary: '$50k-80k/month',
    dateApplied: 'Feb 2, 2019 19:28',
    status: 'Active'
  },
  {
    id: '2',
    jobTitle: 'Product Designer',
    company: 'Dribbble',
    logo: '🎨',
    logoColor: 'bg-pink-500',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-600',
    location: 'Dhaka',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 7, 2019 23:26',
    status: 'Active'
  },
  {
    id: '3',
    jobTitle: 'Junior Graphic Designer',
    company: 'Apple',
    logo: '🍎',
    logoColor: 'bg-gray-900',
    type: 'Temporary',
    typeColor: 'bg-blue-100 text-blue-600',
    location: 'Brazil',
    salary: '$50k-80k/month',
    dateApplied: 'Feb 2, 2019 19:28',
    status: 'Active'
  },
  {
    id: '4',
    jobTitle: 'Visual Designer',
    company: 'Microsoft',
    logo: '🪟',
    logoColor: 'bg-blue-600',
    type: 'Contract Base',
    typeColor: 'bg-blue-100 text-blue-600',
    location: 'Wisconsin',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 7, 2019 23:26',
    status: 'Active'
  },
  {
    id: '5',
    jobTitle: 'UX Researcher',
    company: 'Google',
    logo: '🔍',
    logoColor: 'bg-red-500',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-600',
    location: 'California',
    salary: '$60k-90k/month',
    dateApplied: 'Jan 15, 2019 10:30',
    status: 'Pending'
  },
  {
    id: '6',
    jobTitle: 'Frontend Developer',
    company: 'Meta',
    logo: '📘',
    logoColor: 'bg-blue-700',
    type: 'Remote',
    typeColor: 'bg-blue-100 text-blue-600',
    location: 'New York',
    salary: '$70k-100k/month',
    dateApplied: 'Mar 20, 2019 14:45',
    status: 'Active'
  }
];



//Applied Jobs Page

// ============ TYPES ============
export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  logoColor: string;
  type: string;
  typeColor: string;
  location: string;
  salary: string;
  dateApplied: string;
  status: 'Active' | 'Pending' | 'Rejected';
  timestamp: number;
}

export interface FilterState {
  search: string;
  jobType: string;
  status: string;
  location: string;
}

// ============ DUMMY DATA ============
export const jobsData: Job[] = [
  {
    id: '1',
    title: 'Networking Engineer',
    company: 'Upwork',
    logo: '🟢',
    logoColor: 'bg-green-500',
    type: 'Remote',
    typeColor: 'bg-blue-100 text-blue-700',
    location: 'Washington',
    salary: '$50k-80k/month',
    dateApplied: 'Feb 2, 2019 19:28',
    status: 'Active',
    timestamp: 1549130880000
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'Dribbble',
    logo: '🎨',
    logoColor: 'bg-pink-500',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-700',
    location: 'Dhaka',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 7, 2019 23:26',
    status: 'Active',
    timestamp: 1575759960000
  },
  {
    id: '3',
    title: 'Junior Graphic Designer',
    company: 'Apple',
    logo: '🍎',
    logoColor: 'bg-gray-900',
    type: 'Temporary',
    typeColor: 'bg-purple-100 text-purple-700',
    location: 'Brazil',
    salary: '$50k-80k/month',
    dateApplied: 'Feb 2, 2019 19:28',
    status: 'Active',
    timestamp: 1549130880000
  },
  {
    id: '4',
    title: 'Visual Designer',
    company: 'Microsoft',
    logo: '🪟',
    logoColor: 'bg-blue-600',
    type: 'Contract Base',
    typeColor: 'bg-indigo-100 text-indigo-700',
    location: 'Wisconsin',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 7, 2019 23:26',
    status: 'Active',
    timestamp: 1575759960000
  },
  {
    id: '5',
    title: 'Marketing Officer',
    company: 'Twitter',
    logo: '🐦',
    logoColor: 'bg-sky-500',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-700',
    location: 'United States',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 4, 2019 21:42',
    status: 'Active',
    timestamp: 1575492120000
  },
  {
    id: '6',
    title: 'UI/UX Designer',
    company: 'Facebook',
    logo: '📘',
    logoColor: 'bg-blue-700',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-700',
    location: 'North Dakota',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 30, 2019 07:52',
    status: 'Active',
    timestamp: 1577692320000
  },
  {
    id: '7',
    title: 'Software Engineer',
    company: 'Google',
    logo: '🔍',
    logoColor: 'bg-red-500',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-700',
    location: 'New York',
    salary: '$50k-80k/month',
    dateApplied: 'Dec 30, 2019 05:18',
    status: 'Active',
    timestamp: 1577683080000
  },
  {
    id: '8',
    title: 'Front End Developer',
    company: 'Reddit',
    logo: '🤖',
    logoColor: 'bg-orange-600',
    type: 'Full Time',
    typeColor: 'bg-blue-100 text-blue-700',
    location: 'Michigan',
    salary: '$50k-80k/month',
    dateApplied: 'Mar 20, 2019 23:14',
    status: 'Active',
    timestamp: 1553122440000
  }
];



//Favorite Jobs Page
// ============ TYPES ============
export interface FavoriteJob {
  id: string;
  title: string;
  company: string;
  logo: string;
  logoColor: string;
  type: string;
  location: string;
  salary: string;
  deadline: string;
  daysRemaining: number;
  isExpired: boolean;
  isFavorite: boolean;
}

// ============ DUMMY DATA ============
export const favoriteJobsData: FavoriteJob[] = [
  {
    id: '1',
    title: 'Technical Support Specialist',
    company: 'Google',
    logo: '🔍',
    logoColor: 'bg-red-500',
    type: 'Full Time',
    location: 'Idaho, USA',
    salary: '$15K-$20K',
    deadline: 'Job Expire',
    daysRemaining: 0,
    isExpired: true,
    isFavorite: true
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    company: 'YouTube',
    logo: '📺',
    logoColor: 'bg-red-600',
    type: 'Full Time',
    location: 'Minnesota, USA',
    salary: '$10K-$15K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '3',
    title: 'Senior UX Designer',
    company: 'Microsoft',
    logo: '🪟',
    logoColor: 'bg-blue-600',
    type: 'Full Time',
    location: 'United Kingdom of Great Britain',
    salary: '$30K-$35K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '18',
    title: 'Sr.Product Designer',
    company: 'Twitter',
    logo: '🐦',
    logoColor: 'bg-sky-500',
    type: 'Full Time',
    location: 'Sivas, Turkey',
    salary: '$50K-$70K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: false
  },
  {
    id: '4',
    title: 'Junior Graphic Designer',
    company: 'Facebook',
    logo: '📘',
    logoColor: 'bg-blue-700',
    type: 'Full Time',
    location: 'Mymensingh, Bangladesh',
    salary: '$40K-$50K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '5',
    title: 'Technical Support Specialist',
    company: 'Google',
    logo: '🔍',
    logoColor: 'bg-red-500',
    type: 'Full Time',
    location: 'Idaho, USA',
    salary: '$15K-$20K',
    deadline: 'Job Expire',
    daysRemaining: 0,
    isExpired: true,
    isFavorite: true
  },
  {
    id: '6',
    title: 'Product Designer',
    company: 'Twitter',
    logo: '🐦',
    logoColor: 'bg-sky-500',
    type: 'Full Time',
    location: 'Sivas, Turkey',
    salary: '$50K-$70K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '7',
    title: 'Project Manager',
    company: 'GitLab',
    logo: '🦊',
    logoColor: 'bg-orange-600',
    type: 'Full Time',
    location: 'Ohio, USA',
    salary: '$50K-$80K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '14',
    title: 'Sr.Product Designer',
    company: 'Twitter',
    logo: '🐦',
    logoColor: 'bg-sky-500',
    type: 'Full Time',
    location: 'Sivas, Turkey',
    salary: '$50K-$70K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: false
  },
  {
    id: '8',
    title: 'Technical Support Specialist',
    company: 'Google',
    logo: '🔍',
    logoColor: 'bg-red-500',
    type: 'Full Time',
    location: 'Idaho, USA',
    salary: '$15K-$20K',
    deadline: 'Job Expire',
    daysRemaining: 0,
    isExpired: true,
    isFavorite: true
  },
  {
    id: '9',
    title: 'Technical Support Specialist',
    company: 'Google',
    logo: '🔍',
    logoColor: 'bg-red-500',
    type: 'Full Time',
    location: 'Idaho, USA',
    salary: '$15K-$20K',
    deadline: 'Job Expire',
    daysRemaining: 0,
    isExpired: true,
    isFavorite: true
  },
  {
    id: '10',
    title: 'Marketing Manager',
    company: 'Microsoft',
    logo: '🎨',
    logoColor: 'bg-blue-600',
    type: 'Temporary',
    location: 'Konya, Turkey',
    salary: '$20K-$25K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '11',
    title: 'Visual Designer',
    company: 'Apple',
    logo: '🍎',
    logoColor: 'bg-gray-900',
    type: 'Part Time',
    location: 'Washington, USA',
    salary: '$10K-$15K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '12',
    title: 'Interaction Designer',
    company: 'Figma',
    logo: '🎨',
    logoColor: 'bg-purple-600',
    type: 'Remote',
    location: 'Penn, USA',
    salary: '$35K-$40K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  },
  {
    id: '13',
    title: 'Senior UX Designer',
    company: 'Upwork',
    logo: '🟢',
    logoColor: 'bg-green-600',
    type: 'Contract Base',
    location: 'Sylhet, Bangladesh',
    salary: '$30K-$35K',
    deadline: '4 Days Remaining',
    daysRemaining: 4,
    isExpired: false,
    isFavorite: true
  }
];



//Settings Page
// ============ TYPES ============
export interface Resume {
  id: string;
  name: string;
  size: string;
}

export interface PersonalFormData {
  fullName: string;
  title: string;
  experience: string;
  education: string;
  website: string;
  profilePicture: File | null;
}

export interface ProfileFormData {
  nationality: string;
  dateOfBirth: Date | undefined;
  gender: string;
  maritalStatus: string;
  education: string;
  experience: string;
  biography: string;
}


export type TabType = 'personal' | 'profile' | 'social' | 'account';

// ============ TYPES ============
export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface SocialPlatform {
  value: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

// ============ SOCIAL PLATFORMS DATA ============
export const socialPlatforms: SocialPlatform[] = [
  {
    value: 'facebook',
    label: 'Facebook',
    icon: <Facebook className="w-4 h-4" />,
    color: 'text-blue-600'
  },
  {
    value: 'twitter',
    label: 'Twitter',
    icon: <Twitter className="w-4 h-4" />,
    color: 'text-sky-500'
  },
  {
    value: 'instagram',
    label: 'Instagram',
    icon: <Instagram className="w-4 h-4" />,
    color: 'text-pink-600'
  },
  {
    value: 'linkedin',
    label: 'LinkedIn',
    icon: <Linkedin className="w-4 h-4" />,
    color: 'text-blue-700'
  },
  {
    value: 'github',
    label: 'GitHub',
    icon: <Github className="w-4 h-4" />,
    color: 'text-gray-900'
  },
  {
    value: 'youtube',
    label: 'YouTube',
    icon: <Youtube className="w-4 h-4" />,
    color: 'text-red-600'
  },
  {
    value: 'website',
    label: 'Website',
    icon: <Globe className="w-4 h-4" />,
    color: 'text-emerald-600'
  }
];


//Account Settings Tab
// ============ DUMMY DATA ============
export const countries = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+880', flag: '🇧🇩', name: 'Bangladesh' },
  { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
];

export const notificationOptions = [
  { id: 'shortlisted', label: 'Notify me when employers shortlisted me', defaultChecked: true },
  { id: 'saved', label: 'Notify me when employers saved my profile', defaultChecked: false },
  { id: 'expired', label: 'Notify me when my applied jobs are expire', defaultChecked: false },
  { id: 'rejected', label: 'Notify me when employers rejected me', defaultChecked: true },
  { id: 'jobAlerts', label: 'Notify me when I have up to 5 job alerts', defaultChecked: true },
];

// ============ TYPES ============
export interface ContactInfo {
  mapLocation: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
}

export interface JobAlerts {
  role: string;
  location: string;
}

export interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface NotificationSettings {
  [key: string]: boolean;
}