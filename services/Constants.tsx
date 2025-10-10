import {
  LayoutDashboard,
  BarChart3,
  Settings,
  Users,
  Briefcase,
  UserPlus,
  CalendarCheck,
  FileText,
  CheckCircle,
  Smile,
  Building2,
  Phone,
  Mail,
  Clock,
  MapPin,
} from "lucide-react";

export const SidebarOptions = [
  {
    name: "Overview",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Manage Jobs",
    icon: Briefcase,
    subMenu: [
      {
        name: "All Requisitions",
        path: "/all-requisitions",
      },
      {
        name: "Create Requisitions",
        path: "/create-requisition",
      },
      {
        name: "My Requisitions",
        path: "/my-requisitions",
      },
      {
        name: "Interview",
        path: "/interviews",
      },
    ],
  },
  {
    name: "Manage People",
    icon: Users,
    subMenu: [
      {
        name: "All Candidates",
        path: "/all-candidates",
      },
      {
        name: "Create Candidates",
        path: "/create-candidate",
      },
      {
        name: "Interact Candidates",
        path: "/interact-candidates",
      },
    ],
  },
  {
    name: "Measure Performance",
    icon: BarChart3,
    subMenu: [
      {
        name: "Hiring Metrics",
        path: "/hiring-metrics",
      },
      {
        name: "Interview",
        path: "/performance/interview",
      },
    ],
  },
  {
    name: "Administration",
    icon: Settings,
    subMenu: [
      {
        name: "User Management",
        path: "/admin/user-management",
      },
      {
        name: "Company Profile",
        path: "/company-profile",
      },
      {
        name: "Employee",
        path: "/employee",
      },
      /*{
        name: "Job Templates",
        path: "/admin/job-templates",
      },*/
    ],
  },
];

export const statsData = [
  {
    title: "Total Employee",
    count: 560,
    change: "+12%",
    positive: true,
    updatedOn: "July 16, 2023",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Total Applicant",
    count: 1050,
    change: "+5%",
    positive: true,
    updatedOn: "July 14, 2023",
    icon: <UserPlus className="w-6 h-6" />,
  },
  {
    title: "Today Attendance",
    count: 470,
    change: "-8%",
    positive: false,
    updatedOn: "July 14, 2023",
    icon: <CalendarCheck className="w-6 h-6" />,
  },
  {
    title: "Total Projects",
    count: 250,
    change: "+12%",
    positive: true,
    updatedOn: "July 10, 2023",
    icon: <Briefcase className="w-6 h-6" />,
  },
];

export const attendanceTable = [
  {
    name: "Leslie Watson",
    role: "Team Lead - Design",
    type: "Office",
    checkIn: "09:27 AM",
    status: "On Going",
    avatar: "/avatars/1.png",
  },
  {
    name: "Darlene Robertson",
    role: "Web Designer",
    type: "Office",
    checkIn: "10:15 AM",
    status: "Leave",
    avatar: "/avatars/2.png",
  },
  {
    name: "Jacob Jones",
    role: "Medical Assistant",
    type: "Remote",
    checkIn: "10:24 AM",
    status: "Leave",
    avatar: "/avatars/3.png",
  },
  {
    name: "Kathryn Murphy",
    role: "Marketing Coordinator",
    type: "Office",
    checkIn: "09:10 AM",
    status: "On Time",
    avatar: "/avatars/4.png",
  },
  {
    name: "Leslie Alexander",
    role: "Data Analyst",
    type: "Office",
    checkIn: "09:15 AM",
    status: "On Time",
    avatar: "/avatars/5.png",
  },
  {
    name: "Ronald Richards",
    role: "Python Developer",
    type: "Remote",
    checkIn: "09:29 AM",
    status: "On Time",
    avatar: "/avatars/6.png",
  },
  {
    name: "Jenny Wilson",
    role: "React JS Developer",
    type: "Remote",
    checkIn: "11:30 AM",
    status: "Leave",
    avatar: "/avatars/7.png",
  },
];

export const scheduleData = [
  {
    date: "2025-07-06",
    events: [
      {
        time: "09:30",
        title: "UI/UX Designer",
        task: "Practical Task Review",
      },
      {
        time: "12:00",
        title: "Magento Developer",
        task: "Resume Review",
      },
      {
        time: "01:30",
        title: "Sales Manager",
        task: "Final HR Round",
      },
    ],
  },
  {
    date: "2025-07-07",
    events: [
      {
        time: "09:30",
        title: "Front-end Developer",
        task: "Practical Task Review",
      },
      {
        time: "11:00",
        title: "React JS",
        task: "TL Meeting",
      },
      {
        time: "09:30",
        title: "Front-end Developer",
        task: "Practical Task Review",
      },
      {
        time: "11:00",
        title: "React JS",
        task: "TL Meeting",
      },
      {
        time: "09:30",
        title: "Front-end Developer",
        task: "Practical Task Review",
      },
      {
        time: "11:00",
        title: "React JS",
        task: "TL Meeting",
      },
      {
        time: "09:30",
        title: "Front-end Developer",
        task: "Practical Task Review",
      },
      {
        time: "11:00",
        title: "React JS",
        task: "TL Meeting",
      },
    ],
  },
];



//Home Page

// Types
export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  category: string;
  type: string;
  salary: string;
  salaryMin: number;
  salaryMax: number;
  location: string;
  postedTime: string;
  postedMinutes: number;
  experienceLevel: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  jobCount: string;
}

export interface Stat {
  icon: string;
  count: string;
  label: string;
}

// Dummy Data
export const statsDataHome: Stat[] = [
  { icon: "briefcase", count: "25,850", label: "Live Jobs" },
  { icon: "users", count: "10,250", label: "Candidates" },
  { icon: "building", count: "18,400", label: "Companies" },
];

export const jobsData: Job[] = [
  {
    id: "1",
    title: "Forward Security Director",
    company: "Beach, Schaepe and Schultz Co",
    logo: "🎨",
    category: "Hotels & Tourism",
    type: "Full Time",
    salary: "$40000-$42000",
    salaryMin: 40000,
    salaryMax: 42000,
    location: "New-York, USA",
    postedTime: "10 min ago",
    postedMinutes: 10,
    experienceLevel: "Expert",
  },
  {
    id: "2",
    title: "Regional Creative Facilitator",
    company: "Waelchi - Becker Co",
    logo: "🎭",
    category: "Media",
    type: "Part Time",
    salary: "$28000-$32000",
    salaryMin: 28000,
    salaryMax: 32000,
    location: "Los-Angeles, USA",
    postedTime: "12 min ago",
    postedMinutes: 12,
    experienceLevel: "Intermediate",
  },
  {
    id: "3",
    title: "Internal Integration Planner",
    company: "Mraz, Quigley and Roob Inc",
    logo: "🎪",
    category: "Construction",
    type: "Full Time",
    salary: "$48000-$50000",
    salaryMin: 48000,
    salaryMax: 50000,
    location: "Texas, USA",
    postedTime: "15 min ago",
    postedMinutes: 15,
    experienceLevel: "Expert",
  },
  {
    id: "4",
    title: "District Intranet Director",
    company: "VonRueden - Weber Co",
    logo: "🎯",
    category: "Commerce",
    type: "Full Time",
    salary: "$43000-$48000",
    salaryMin: 43000,
    salaryMax: 48000,
    location: "Florida, USA",
    postedTime: "24 min ago",
    postedMinutes: 24,
    experienceLevel: "Fresher",
  },
  {
    id: "5",
    title: "Corporate Tactics Facilitator",
    company: "Cormier, Turner and Flatley Inc",
    logo: "🎮",
    category: "Commerce",
    type: "Full Time",
    salary: "$38000-$40000",
    salaryMin: 38000,
    salaryMax: 40000,
    location: "Boston, USA",
    postedTime: "26 min ago",
    postedMinutes: 26,
    experienceLevel: "Intermediate",
  },
  {
    id: "6",
    title: "Forward Accounts Consultant",
    company: "Miller Group",
    logo: "🎪",
    category: "Financial services",
    type: "Seasonal",
    salary: "$45000-$48000",
    salaryMin: 45000,
    salaryMax: 48000,
    location: "Boston, USA",
    postedTime: "30 min ago",
    postedMinutes: 30,
    experienceLevel: "Expert",
  },
  {
    id: "7",
    title: "Senior Software Engineer",
    company: "Tech Innovations Ltd",
    logo: "💻",
    category: "Telecommunications",
    type: "Full Time",
    salary: "$80000-$95000",
    salaryMin: 80000,
    salaryMax: 95000,
    location: "San Francisco, USA",
    postedTime: "1 hour ago",
    postedMinutes: 60,
    experienceLevel: "Expert",
  },
  {
    id: "8",
    title: "Marketing Manager",
    company: "Brand Solutions Inc",
    logo: "📱",
    category: "Media",
    type: "Freelance",
    salary: "$55000-$65000",
    salaryMin: 55000,
    salaryMax: 65000,
    location: "Chicago, USA",
    postedTime: "2 hours ago",
    postedMinutes: 120,
    experienceLevel: "Intermediate",
  },
  {
    id: "9",
    title: "UI/UX Designer",
    company: "Creative Studios",
    logo: "🎨",
    category: "Media",
    type: "Freelance",
    salary: "$35000-$45000",
    salaryMin: 35000,
    salaryMax: 45000,
    location: "Remote",
    postedTime: "3 hours ago",
    postedMinutes: 180,
    experienceLevel: "Fresher",
  },
  {
    id: "10",
    title: "Data Analyst",
    company: "Analytics Pro",
    logo: "📊",
    category: "Financial services",
    type: "Part Time",
    salary: "$42000-$50000",
    salaryMin: 42000,
    salaryMax: 50000,
    location: "Seattle, USA",
    postedTime: "5 hours ago",
    postedMinutes: 300,
    experienceLevel: "Intermediate",
  },
];

export const categoriesData: Category[] = [
  { id: "1", name: "Agriculture", icon: "🌾", jobCount: "1254 jobs" },
  { id: "2", name: "Metal Production", icon: "🔧", jobCount: "815 jobs" },
  { id: "3", name: "Commerce", icon: "🛍️", jobCount: "2082 jobs" },
  { id: "4", name: "Construction", icon: "🏗️", jobCount: "1520 jobs" },
  { id: "5", name: "Hotels & Tourism", icon: "🏨", jobCount: "1022 jobs" },
  { id: "6", name: "Education", icon: "📚", jobCount: "1488 jobs" },
  { id: "7", name: "Financial Services", icon: "💰", jobCount: "1828 jobs" },
  { id: "8", name: "Transport", icon: "🚚", jobCount: "1244 jobs" },
];




//Jobs page

// ============ TYPES ============

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  openJobs: string;
}

export interface FilterState {
  search: string;
  location: string;
  categories: string[];
  jobTypes: string[];
  experienceLevels: string[];
  datePosted: string;
  salaryRange: [number, number];
  selectedTags: string[];
}

// ============ DUMMY DATA ============

export const companiesData: Company[] = [
  {
    id: "1",
    name: "Instagram",
    logo: "📷",
    description:
      "Elit velit mauris aliquam elit sem Lorem sagittis consectetur aliquot massa euis",
    openJobs: "8 open jobs",
  },
  {
    id: "2",
    name: "Tesla",
    logo: "⚡",
    description:
      "At pellentesque arnet odio orax imperdiet vitit. Ac magna aliguet massa dui",
    openJobs: "13 open jobs",
  },
  {
    id: "3",
    name: "McDonald's",
    logo: "🍔",
    description:
      "Odio aliguet tellus vellus mausuada. Faucibus id enim proin in venenatis pharetra",
    openJobs: "16 open jobs",
  },
  {
    id: "4",
    name: "Apple",
    logo: "🍎",
    description:
      "Et odio sem tellus ultrices pellenteti. Tristique mauris natoque sapien",
    openJobs: "9 open jobs",
  },
];

export const filterOptions = {
  categories: [
    { label: "Commerce", count: 10 },
    { label: "Telecommunications", count: 10 },
    { label: "Hotels & Tourism", count: 10 },
    { label: "Education", count: 10 },
    { label: "Financial services", count: 10 },
    { label: "Media", count: 10 },
    { label: "Construction", count: 10 },
  ],
  jobTypes: [
    { label: "Full Time", count: 10 },
    { label: "Part Time", count: 10 },
    { label: "Freelance", count: 10 },
    { label: "Seasonal", count: 10 },
    { label: "Fixed-Price", count: 10 },
  ],
  experienceLevels: [
    { label: "No-experience", count: 10 },
    { label: "Fresher", count: 10 },
    { label: "Intermediate", count: 10 },
    { label: "Expert", count: 10 },
  ],
  datePosted: [
    { label: "All", count: 10 },
    { label: "Last Hour", count: 10 },
    { label: "Last 24 Hours", count: 10 },
    { label: "Last 7 Days", count: 10 },
    { label: "Last 30 Days", count: 10 },
  ],
  tags: [
    "engineering",
    "design",
    "ui/ux",
    "marketing",
    "management",
    "soft",
    "construction",
  ],
};




//Job Details page 
// ============ TYPES ============
export interface JobDetails {
  id: string;
  title: string;
  company: string;
  logo: string;
  category: string;
  type: string;
  salary: string;
  location: string;
  postedTime: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  tags: string[];
  jobOverview: {
    jobTitle: string;
    jobType: string;
    category: string;
    experience: string;
    degree: string;
    offeredSalary: string;
    location: string;
  };
}

export interface RelatedJob {
  id: string;
  title: string;
  company: string;
  logo: string;
  category: string;
  type: string;
  salary: string;
  location: string;
  postedTime: string;
}

// ============ DUMMY DATA ============
export const jobData: JobDetails = {
  id: '1',
  title: 'Corporate Solutions Executive',
  company: 'Leffler and Sons',
  logo: '🎨',
  category: 'Commerce',
  type: 'Full time',
  salary: '$40000-$42000',
  location: 'New-York, USA',
  postedTime: '10 min ago',
  description: `Nunc sed a nisl purus. Nibh dis faucibus proin lacus tristique. Sit congue non vitae odio sit erat in. Felis ac ultricies a sed massa. Ornare varius faucibus nisl vitae vitae cras ornare. Cras facilisis dignissim augue lorem amet adipiscing cursus fames mauris. Tellus amet porta proin in. Sem quis viverra viverra odio ornare nunc.

Et nunc ut tempus duis nisl sed massa. Ornare varius faucibus nisl vitae vitae cras ornare. Cras facilisis dignissim augue lorem amet adipiscing cursus fames mauris. Tellus amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae. Quisque tincidunt metus lectus porta parturient quis nisl. Dolor massa lorem neque vivamus laoreet.`,
  responsibilities: [
    'Et nunc ut tempus duis nisl sed massa. Ornare varius faucibus nisl vitae vitae cras ornare. Cras facilisis dignissim augue',
    'Ornare varius faucibus nisl vitae vitae cras ornare. Cras facilisis dignissim augue lorem amet adipiscing cursus fames mauris. Tellus amet porta proin in',
    'Ornare varius faucibus nisl vitae vitae cras ornare. Cras facilisis dignissim augue lorem amet adipiscing cursus fames',
    'Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae. Quisque tincidunt metus lectus porta',
    'Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae. Quisque tincidunt metus lectus porta',
    'Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae. Quisque tincidunt metus lectus porta'
  ],
  skills: [
    'Et nunc ut tempus duis nisl sed massa. Ornare varius faucibus nisl vitae vitae cras ornare.',
    'Ornare varius faucibus nisl vitae vitae cras ornare',
    'Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae',
    'Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae',
    'Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae'
  ],
  tags: ['Full-time', 'Commerce', 'New - York', 'Corporate', 'Location'],
  jobOverview: {
    jobTitle: 'Corporate Solutions Executive',
    jobType: 'Full',
    category: 'Commerce',
    experience: '2 Years',
    degree: 'Master',
    offeredSalary: '$40000-$42000',
    location: 'New-York, USA'
  }
};

export const relatedJobsData: RelatedJob[] = [
  {
    id: '2',
    title: 'Internal Creative Coordinator',
    company: 'Green Group',
    logo: '🎭',
    category: 'Commerce',
    type: 'Full time',
    salary: '$40000-$46000',
    location: 'New-York, USA',
    postedTime: '24 min ago'
  },
  {
    id: '3',
    title: 'District Intranet Director',
    company: 'VonRueden - Weber Co',
    logo: '🎯',
    category: 'Commerce',
    type: 'Full time',
    salary: '$43000-$48000',
    location: 'New-York, USA',
    postedTime: '24 min ago'
  },
  {
    id: '4',
    title: 'Corporate Tactics Facilitator',
    company: 'Cormier, Turner and Flatley Inc',
    logo: '🎮',
    category: 'Commerce',
    type: 'Full time',
    salary: '$38000-$40000',
    location: 'New-York, USA',
    postedTime: '26 min ago'
  }
];




//About page
// ============ TYPES ============
export interface HowItWorksStep {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface VideoFeature {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BestFeature {
  icon: React.ReactNode;
  title: string;
}

// ============ DUMMY DATA ============
export const howItWorksSteps: HowItWorksStep[] = [
  {
    icon: <UserPlus className="w-8 h-8" />,
    title: 'Create Account',
    description: 'Nunc sed a nisl purus. Nibh dis faucibus proin lacus'
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: 'Upload Resume',
    description: 'Felis eu ultricies a sed massa. Commodo fringilla leo tempor'
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: 'Find Jobs',
    description: 'Commodo fringilla leo tempor risus blandit ultricies proin'
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: 'Apply Job',
    description: 'Nisi enim hendrerit enim volutpat. Sem quis viterra'
  }
];

export const videoFeatures: VideoFeature[] = [
  {
    number: '1',
    title: 'Elit gravida lorem amet porta risus vitae at',
    description: 'Learn more'
  },
  {
    number: '2',
    title: 'Volutpat dui lacus mattis urna platea...',
    description: 'Learn more'
  },
  {
    number: '3',
    title: 'Elementum faucibus netus gravida lacus lorem',
    description: 'Learn more'
  }
];

export const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'Can I upload a CV?',
    answer: 'Nunc sed a nisl purus. Nibh dis faucibus proin lacus tristique. Sit congue non vitae odio sit erat in. Felis eu ultricies a sed massa. Commodo fringilla leo tempor risus blandit ultricies proin. Habitasse neque faucibus in laoreet vitnis. Nisi enim hendrerit enim volutpat. Sem quis viverra viverra odio mauris nunc.'
  },
  {
    id: '2',
    question: 'How long will the recruitment process take?',
    answer: 'The recruitment process typically takes 2-4 weeks depending on the position. This includes initial screening, interviews, and final selection. We strive to keep candidates informed throughout the entire process.'
  },
  {
    id: '3',
    question: 'What does the recruitment and selection process involve?',
    answer: 'Our recruitment process involves several stages: application review, phone screening, technical assessment (if applicable), in-person or video interviews, and reference checks. Each stage is designed to ensure the best fit for both the candidate and the company.'
  },
  {
    id: '4',
    question: 'Do you recruit for Graduates, Apprentices and Students?',
    answer: 'Yes, we have dedicated programs for graduates, apprentices, and students. We offer internships, entry-level positions, and graduate training programs across various departments. These opportunities are designed to help you kickstart your career with proper mentorship and training.'
  },
  {
    id: '5',
    question: 'Can I receive notifications for any future jobs that may interest me?',
    answer: 'Absolutely! You can set up job alerts based on your preferences including job category, location, and experience level. We will send you email notifications whenever a matching position becomes available. You can manage your notification preferences in your account settings.'
  }
];

export const bestFeatures: BestFeature[] = [
  {
    icon: <Smile className="w-6 h-6" />,
    title: 'Quality Job'
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: 'Resume builder'
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: 'Top Companies'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Top Talents'
  }
];




//Contact us page 
// ============ TYPES ============
export interface ContactInfo {
  icon: React.ReactNode;
  title: string;
  content: string;
}

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

// ============ DUMMY DATA ============
export const contactInfoData: ContactInfo[] = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Call for inquiry',
    content: '+257 388-6895'
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Send us email',
    content: 'kramulous@sbcglobal.net'
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Opening hours',
    content: 'Mon - Fri: 10AM - 10PM'
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Office',
    content: '19 North Road Piscataway, NY 08854'
  }
];
