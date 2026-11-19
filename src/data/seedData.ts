import { 
  VolunteerProfile, 
  NGO, 
  Opportunity, 
  Application, 
  ScheduleShift, 
  Task, 
  ParticipationRecord, 
  FeedbackReview, 
  Certificate 
} from '../types';

export const initialVolunteerProfile: VolunteerProfile = {
  id: 'vol-101',
  name: 'Maya Chen',
  email: 'maya.chen@example.org',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
  bio: 'Full-stack software developer & STEM mentor passionate about environmental sustainability, youth education, and community hunger relief.',
  location: 'San Francisco, CA',
  travelRadiusKm: 25,
  remotePreference: 'hybrid',
  skills: [
    'Web Development',
    'Python',
    'Teaching & Tutoring',
    'Graphic Design',
    'Social Media',
    'Event Coordination',
    'First Aid / CPR'
  ],
  interests: [
    'Education & Youth',
    'Environment & Climate',
    'Hunger Relief',
    'Tech for Good'
  ],
  availability: {
    days: ['Saturday', 'Sunday', 'Thursday'],
    timeSlots: ['Morning', 'Afternoon'],
    hoursPerWeek: 6,
  },
  experienceLevel: 'Intermediate',
  verifiedHours: 42.5,
  completedProjectsCount: 9,
  rating: 4.96,
  reviewsCount: 14,
  certifications: [
    'American Red Cross First Aid & CPR (Exp 2027)',
    'Youth STEM Mentorship Background Clearance',
    'Food Handler Safety Certification'
  ],
  phone: '+1 (415) 555-0192',
  languages: ['English (Fluent)', 'Mandarin (Conversational)'],
  badges: [
    {
      id: 'badge-1',
      title: 'Century Club (Level 1)',
      icon: '🏆',
      description: 'Completed 40+ verified service hours',
      earnedDate: '2026-10-12',
      category: 'hours'
    },
    {
      id: 'badge-2',
      title: 'Code Mentor Hero',
      icon: '💻',
      description: 'Mentored over 20 students in programming basics',
      earnedDate: '2026-09-28',
      category: 'skills'
    },
    {
      id: 'badge-3',
      title: 'Eco Guardian',
      icon: '🌱',
      description: 'Participated in 4+ urban reforestation and climate events',
      earnedDate: '2026-08-15',
      category: 'impact'
    },
    {
      id: 'badge-4',
      title: 'Weekend Champion',
      icon: '⚡',
      description: 'Completed 6 consecutive weekend volunteer shifts',
      earnedDate: '2026-11-02',
      category: 'consistency'
    }
  ]
};

export const initialNGOs: NGO[] = [
  {
    id: 'ngo-1',
    name: 'GreenEarth Alliance',
    logo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=150&auto=format&fit=crop&q=80',
    mission: 'Pioneering urban forestry, micro-habitat restoration, and community compost hubs across Northern California.',
    category: 'Environment & Climate',
    location: 'San Francisco, CA',
    verified: true,
    contactEmail: 'hello@greenearthalliance.org',
    phone: '+1 (415) 800-4321',
    website: 'https://greenearthalliance.example.org',
    rating: 4.92,
    reviewsCount: 48,
    activeOpportunitiesCount: 3,
    foundedYear: 2017
  },
  {
    id: 'ngo-2',
    name: 'CodeForHope Foundation',
    logo: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=150&auto=format&fit=crop&q=80',
    mission: 'Bridging the digital divide by offering free coding bootcamps, robotics workshops, and career pathways to youth from underserved areas.',
    category: 'Education & Youth',
    location: 'San Francisco & Remote',
    verified: true,
    contactEmail: 'contact@codeforhope.org',
    phone: '+1 (510) 902-8811',
    website: 'https://codeforhope.example.org',
    rating: 4.98,
    reviewsCount: 65,
    activeOpportunitiesCount: 2,
    foundedYear: 2019
  },
  {
    id: 'ngo-3',
    name: 'NourishAll Community Pantry',
    logo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&auto=format&fit=crop&q=80',
    mission: 'Distributing over 15,000 lbs of fresh, rescued produce and grocery boxes weekly to food-insecure families and senior citizens.',
    category: 'Hunger Relief',
    location: 'San Francisco, CA',
    verified: true,
    contactEmail: 'dispatch@nourishall.org',
    phone: '+1 (415) 321-9988',
    website: 'https://nourishall.example.org',
    rating: 4.89,
    reviewsCount: 77,
    activeOpportunitiesCount: 2,
    foundedYear: 2015
  },
  {
    id: 'ngo-4',
    name: 'HealthBridge Mobile Clinic',
    logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=150&auto=format&fit=crop&q=80',
    mission: 'Providing free preventative health screenings, hygiene aid, and bilingual navigation for uninsured residents.',
    category: 'Healthcare & Mental Health',
    location: 'Oakland, CA',
    verified: true,
    contactEmail: 'volunteer@healthbridge.org',
    phone: '+1 (510) 644-2300',
    website: 'https://healthbridge.example.org',
    rating: 4.91,
    reviewsCount: 31,
    activeOpportunitiesCount: 1,
    foundedYear: 2018
  },
  {
    id: 'ngo-5',
    name: 'Paws & Whiskers Animal Haven',
    logo: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=150&auto=format&fit=crop&q=80',
    mission: 'Compassionate rehabilitation, foster care, and community pet adoption fairs for abandoned and rescue animals.',
    category: 'Animal Welfare',
    location: 'San Jose, CA',
    verified: true,
    contactEmail: 'adoptions@pawswhiskers.org',
    phone: '+1 (408) 723-5500',
    website: 'https://pawswhiskers.example.org',
    rating: 4.87,
    reviewsCount: 54,
    activeOpportunitiesCount: 2,
    foundedYear: 2020
  }
];

export const initialOpportunities: Opportunity[] = [
  {
    id: 'opp-1',
    ngoId: 'ngo-2',
    ngoName: 'CodeForHope Foundation',
    ngoLogo: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Weekend Python & Web Development Mentor for High Schoolers',
    description: 'Guide eager high school students through their first web apps and Python projects! You will coach small breakout groups of 3-4 students, answer debugging questions, and inspire the next generation of engineers.',
    category: 'Education & Youth',
    causes: ['Education & Youth', 'Tech for Good'],
    location: 'San Francisco, CA & Hybrid',
    locationType: 'hybrid',
    address: 'Mission Community Center, 2450 Mission St, SF',
    requiredSkills: ['Python', 'Teaching & Tutoring', 'Web Development'],
    preferredSkills: ['Graphic Design', 'Public Speaking'],
    requiredExperience: 'Intermediate',
    timeCommitment: '3 hrs/week (Saturdays)',
    dateRange: {
      start: '2026-11-21',
      end: '2026-12-19'
    },
    shifts: [
      {
        id: 'shift-101',
        date: '2026-11-21',
        dayOfWeek: 'Saturday',
        startTime: '10:00 AM',
        endTime: '01:00 PM',
        capacity: 8,
        enrolled: 5,
        notes: 'Room 204. Bring your laptop. Refreshments provided.'
      },
      {
        id: 'shift-102',
        date: '2026-11-28',
        dayOfWeek: 'Saturday',
        startTime: '10:00 AM',
        endTime: '01:00 PM',
        capacity: 8,
        enrolled: 4,
        notes: 'Project milestone workshop: Building interactive web calculators.'
      }
    ],
    spotsTotal: 10,
    spotsFilled: 6,
    urgency: 'Medium',
    impactPerk: 'Directly mentor 4 students to build their first portfolio projects',
    prerequisites: ['Pass basic background check', 'Laptop with VS Code installed'],
    status: 'open',
    createdAt: '2026-11-10',
    bannerImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-2',
    ngoId: 'ngo-1',
    ngoName: 'GreenEarth Alliance',
    ngoLogo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Urban Native Tree Planting & Coastal Biodiversity Restoration',
    description: 'Join us at Presidio National Park to plant 150 drought-tolerant native saplings, remove invasive eucalyptus sprouts, and install natural mulch buffers to protect coastal wildlife habitats.',
    category: 'Environment & Climate',
    causes: ['Environment & Climate', 'Community Development'],
    location: 'San Francisco, CA',
    locationType: 'in-person',
    address: 'Presidio Park Trailhead North, San Francisco, CA',
    requiredSkills: ['Event Coordination'],
    preferredSkills: ['First Aid / CPR', 'Carpentry & Construction'],
    requiredExperience: 'Beginner',
    timeCommitment: '4 hours (Sunday morning)',
    dateRange: {
      start: '2026-11-22',
      end: '2026-11-22'
    },
    shifts: [
      {
        id: 'shift-201',
        date: '2026-11-22',
        dayOfWeek: 'Sunday',
        startTime: '09:00 AM',
        endTime: '01:00 PM',
        capacity: 25,
        enrolled: 18,
        notes: 'Wear sturdy closed-toe shoes. Gloves and planting tools provided.'
      }
    ],
    spotsTotal: 25,
    spotsFilled: 18,
    urgency: 'High',
    impactPerk: 'Plants 150+ native trees, offsetting 3.2 metric tons of carbon',
    prerequisites: ['Ability to do light outdoor physical activity'],
    status: 'open',
    createdAt: '2026-11-08',
    bannerImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-3',
    ngoId: 'ngo-3',
    ngoName: 'NourishAll Community Pantry',
    ngoLogo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Community Food Rescue, Grocery Sorting & Drive-Thru Distribution',
    description: 'Assist in unboxing wholesale farm donations, packaging balanced nutrition hampers (produce, grains, dairy), and handing grocery hampers to families at our Saturday morning distribution center.',
    category: 'Hunger Relief',
    causes: ['Hunger Relief', 'Homelessness Support'],
    location: 'San Francisco, CA',
    locationType: 'in-person',
    address: 'Warehouse Hub 4, 1800 Evans Ave, San Francisco, CA',
    requiredSkills: ['Food Distribution'],
    preferredSkills: ['First Aid / CPR', 'Spanish (Conversational)'],
    requiredExperience: 'Any',
    timeCommitment: '3.5 hrs (Thursday or Saturday)',
    dateRange: {
      start: '2026-11-19',
      end: '2026-12-30'
    },
    shifts: [
      {
        id: 'shift-301',
        date: '2026-11-21',
        dayOfWeek: 'Saturday',
        startTime: '08:30 AM',
        endTime: '12:00 PM',
        capacity: 15,
        enrolled: 12,
        notes: 'Warehouse loading bay. Coffee, tea, and warm snacks provided.'
      },
      {
        id: 'shift-302',
        date: '2026-11-26',
        dayOfWeek: 'Thursday',
        startTime: '01:00 PM',
        endTime: '04:30 PM',
        capacity: 10,
        enrolled: 6,
        notes: 'Thanksgiving week pantry packing shift.'
      }
    ],
    spotsTotal: 25,
    spotsFilled: 18,
    urgency: 'Immediate Emergency',
    impactPerk: 'Packages over 450 fresh grocery kits for local neighborhood elders',
    prerequisites: ['Lift boxes up to 15 lbs with partner support'],
    status: 'open',
    createdAt: '2026-11-12',
    bannerImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-4',
    ngoId: 'ngo-2',
    ngoName: 'CodeForHope Foundation',
    ngoLogo: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Digital Literacy Platform UI/UX & Interactive Quiz Developer',
    description: 'Help redesign our student coding exercise portal! We are building engaging visual mini-lessons in JavaScript & HTML. Volunteers can work 100% remotely to build front-end components and lesson previews.',
    category: 'Tech for Good',
    causes: ['Education & Youth', 'Tech for Good'],
    location: 'Remote',
    locationType: 'remote',
    address: 'Fully Remote (Zoom / GitHub / Slack)',
    requiredSkills: ['Web Development', 'Graphic Design'],
    preferredSkills: ['Python', 'Social Media'],
    requiredExperience: 'Intermediate',
    timeCommitment: '4 hrs/week (Flexible Schedule)',
    dateRange: {
      start: '2026-11-20',
      end: '2026-12-28'
    },
    shifts: [
      {
        id: 'shift-401',
        date: '2026-11-23',
        dayOfWeek: 'Monday',
        startTime: '06:00 PM',
        endTime: '07:30 PM',
        capacity: 6,
        enrolled: 3,
        notes: 'Virtual sprint sync meeting. Async work throughout the week.'
      }
    ],
    spotsTotal: 6,
    spotsFilled: 3,
    urgency: 'Medium',
    impactPerk: 'Transforms curriculum interface used by 1,200+ public school students',
    prerequisites: ['Familiarity with React or modern web components'],
    status: 'open',
    createdAt: '2026-11-14',
    bannerImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-5',
    ngoId: 'ngo-4',
    ngoName: 'HealthBridge Mobile Clinic',
    ngoLogo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Mobile Wellness Check-in & Community Health Navigator Assistant',
    description: 'Assist our medical staff at the weekend mobile clinic by welcoming patients, managing intake tablets, translating if multilingual, and distributing hygiene kits and health insurance brochures.',
    category: 'Healthcare & Mental Health',
    causes: ['Healthcare & Mental Health', 'Homelessness Support'],
    location: 'Oakland, CA',
    locationType: 'in-person',
    address: 'East Oakland Community Center, 1424 81st Ave',
    requiredSkills: ['First Aid / CPR', 'Event Coordination'],
    preferredSkills: ['Teaching & Tutoring', 'Spanish (Conversational)'],
    requiredExperience: 'Intermediate',
    timeCommitment: '5 hours (Saturday afternoon)',
    dateRange: {
      start: '2026-11-28',
      end: '2026-11-28'
    },
    shifts: [
      {
        id: 'shift-501',
        date: '2026-11-28',
        dayOfWeek: 'Saturday',
        startTime: '12:30 PM',
        endTime: '05:30 PM',
        capacity: 8,
        enrolled: 4,
        notes: 'Clinical PPE and volunteer badge issued on-site.'
      }
    ],
    spotsTotal: 8,
    spotsFilled: 4,
    urgency: 'High',
    impactPerk: 'Enables healthcare access for 85+ uninsured community members',
    prerequisites: ['First Aid or healthcare enthusiasm', 'Patient privacy agreement'],
    status: 'open',
    createdAt: '2026-11-11',
    bannerImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-6',
    ngoId: 'ngo-5',
    ngoName: 'Paws & Whiskers Animal Haven',
    ngoLogo: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Rescue Animal Socialization, Canine Walking & Shelter Care',
    description: 'Spend your weekend giving love, exercise, and companionship to rescued dogs and cats waiting for adoption. Help with walking, playtime enrichment, and light grooming.',
    category: 'Animal Welfare',
    causes: ['Animal Welfare'],
    location: 'San Jose, CA',
    locationType: 'in-person',
    address: '742 Willow Glen Way, San Jose, CA',
    requiredSkills: ['Animal Care'],
    preferredSkills: ['Event Coordination'],
    requiredExperience: 'Beginner',
    timeCommitment: '3 hours (Sunday afternoon)',
    dateRange: {
      start: '2026-11-22',
      end: '2026-12-20'
    },
    shifts: [
      {
        id: 'shift-601',
        date: '2026-11-22',
        dayOfWeek: 'Sunday',
        startTime: '01:30 PM',
        endTime: '04:30 PM',
        capacity: 12,
        enrolled: 9,
        notes: 'Wear comfortable clothes you do not mind getting pet fur on!'
      }
    ],
    spotsTotal: 12,
    spotsFilled: 9,
    urgency: 'Medium',
    impactPerk: 'Improves socialization and adoption likelihood for 30+ shelter pets',
    prerequisites: ['Comfortable around medium to large energetic dogs'],
    status: 'open',
    createdAt: '2026-11-05',
    bannerImage: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-7',
    ngoId: 'ngo-1',
    ngoName: 'GreenEarth Alliance',
    ngoLogo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Community Garden Composting & Organic Seed Bank Coordinator',
    description: 'Help build and maintain neighborhood aerobic compost stations, test soil fertility, and organize the open community heirloom seed catalog for the upcoming spring growing season.',
    category: 'Environment & Climate',
    causes: ['Environment & Climate', 'Hunger Relief'],
    location: 'San Francisco, CA',
    locationType: 'in-person',
    address: 'Potrero Hill Urban Farm, 890 Connecticut St',
    requiredSkills: ['Event Coordination'],
    preferredSkills: ['Teaching & Tutoring', 'Food Distribution'],
    requiredExperience: 'Beginner',
    timeCommitment: '3 hrs (Thursday mornings)',
    dateRange: {
      start: '2026-11-19',
      end: '2026-12-17'
    },
    shifts: [
      {
        id: 'shift-701',
        date: '2026-11-26',
        dayOfWeek: 'Thursday',
        startTime: '09:00 AM',
        endTime: '12:00 PM',
        capacity: 10,
        enrolled: 4,
        notes: 'Harvesting organic greens and turning active compost batches.'
      }
    ],
    spotsTotal: 10,
    spotsFilled: 4,
    urgency: 'Medium',
    impactPerk: 'Produces 200 lbs of organic compost to enrich community crop beds',
    prerequisites: ['Loves working outdoors with hands in the soil'],
    status: 'open',
    createdAt: '2026-11-09',
    bannerImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'opp-8',
    ngoId: 'ngo-3',
    ngoName: 'NourishAll Community Pantry',
    ngoLogo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&auto=format&fit=crop&q=80',
    ngoVerified: true,
    title: 'Social Media & Impact Storytelling Volunteer',
    description: 'Capture photo highlights, write inspiring 2-minute volunteer stories, and manage our weekly Instagram & LinkedIn community updates to boost local donation awareness.',
    category: 'Hunger Relief',
    causes: ['Hunger Relief', 'Tech for Good'],
    location: 'Remote / Hybrid',
    locationType: 'hybrid',
    address: 'San Francisco, CA (Remote editing + 1 monthly on-site visit)',
    requiredSkills: ['Social Media', 'Graphic Design'],
    preferredSkills: ['Web Development', 'Public Speaking'],
    requiredExperience: 'Intermediate',
    timeCommitment: '2 hrs/week',
    dateRange: {
      start: '2026-11-20',
      end: '2026-12-31'
    },
    shifts: [
      {
        id: 'shift-801',
        date: '2026-11-24',
        dayOfWeek: 'Tuesday',
        startTime: '05:00 PM',
        endTime: '06:30 PM',
        capacity: 3,
        enrolled: 1,
        notes: 'Monthly storytelling editorial call via Google Meet.'
      }
    ],
    spotsTotal: 4,
    spotsFilled: 2,
    urgency: 'Low',
    impactPerk: 'Amplifies donation campaigns reaching 12,000+ local supporters',
    prerequisites: ['Experience with Canva or Figma, good writing skills'],
    status: 'open',
    createdAt: '2026-11-13',
    bannerImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
  }
];

export const initialScheduleShifts: ScheduleShift[] = [
  {
    id: 'sched-1',
    opportunityId: 'opp-1',
    opportunityTitle: 'Weekend Python & Web Development Mentor for High Schoolers',
    ngoName: 'CodeForHope Foundation',
    ngoLogo: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=150&auto=format&fit=crop&q=80',
    date: '2026-11-21',
    dayOfWeek: 'Saturday',
    startTime: '10:00 AM',
    endTime: '01:00 PM',
    location: 'Mission Community Center, 2450 Mission St, SF',
    locationType: 'hybrid',
    status: 'upcoming',
    supervisorNotes: 'Room 204. Bring mentor badge.'
  },
  {
    id: 'sched-2',
    opportunityId: 'opp-2',
    opportunityTitle: 'Urban Native Tree Planting & Coastal Biodiversity Restoration',
    ngoName: 'GreenEarth Alliance',
    ngoLogo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=150&auto=format&fit=crop&q=80',
    date: '2026-11-22',
    dayOfWeek: 'Sunday',
    startTime: '09:00 AM',
    endTime: '01:00 PM',
    location: 'Presidio Park Trailhead North, SF',
    locationType: 'in-person',
    status: 'upcoming',
    supervisorNotes: 'Team meeting point at the Presidio flagpole.'
  },
  {
    id: 'sched-3',
    opportunityId: 'opp-3',
    opportunityTitle: 'Community Food Rescue, Grocery Sorting & Drive-Thru Distribution',
    ngoName: 'NourishAll Community Pantry',
    ngoLogo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&auto=format&fit=crop&q=80',
    date: '2026-11-14',
    dayOfWeek: 'Saturday',
    startTime: '08:30 AM',
    endTime: '12:00 PM',
    location: 'Warehouse Hub 4, 1800 Evans Ave, SF',
    locationType: 'in-person',
    status: 'completed',
    checkInTime: '08:25 AM',
    checkOutTime: '12:05 PM',
    loggedHours: 3.5,
    supervisorNotes: 'Outstanding dedication packing 140 pantry hampers!'
  }
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    opportunityId: 'opp-1',
    opportunityTitle: 'Weekend Python & Web Mentor',
    title: 'Review student week 1 starter repos on GitHub',
    description: 'Check initial HTML/CSS pull requests submitted by students in cohort B and leave encouraging comments.',
    assignedToVolunteerId: 'vol-101',
    assignedToVolunteerName: 'Maya Chen',
    assignedToVolunteerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-11-20',
    commentsCount: 3
  },
  {
    id: 'task-2',
    opportunityId: 'opp-1',
    opportunityTitle: 'Weekend Python & Web Mentor',
    title: 'Prepare demo slide on Python dictionary loops',
    description: 'Create a 5-slide interactive coding snippet explaining key-value pairs using a game inventory analogy.',
    assignedToVolunteerId: 'vol-101',
    assignedToVolunteerName: 'Maya Chen',
    assignedToVolunteerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-11-21',
    commentsCount: 1
  },
  {
    id: 'task-3',
    opportunityId: 'opp-2',
    opportunityTitle: 'Urban Native Tree Planting',
    title: 'Inspect seedling staking gear and water hoses',
    description: 'Ensure 50 tree protection stakes and organic fertilizer bags are organized at Presidio staging post 3.',
    assignedToVolunteerId: 'vol-102',
    assignedToVolunteerName: 'Liam Tanaka',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-11-21',
    commentsCount: 0
  },
  {
    id: 'task-4',
    opportunityId: 'opp-4',
    opportunityTitle: 'Digital Literacy Platform UI/UX',
    title: 'Figma wireframes for coding sandbox badges',
    description: 'Design 6 vector SVG badge assets to celebrate students finishing lessons.',
    assignedToVolunteerId: 'vol-101',
    assignedToVolunteerName: 'Maya Chen',
    assignedToVolunteerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
    status: 'review',
    priority: 'low',
    dueDate: '2026-11-25',
    commentsCount: 4
  },
  {
    id: 'task-5',
    opportunityId: 'opp-3',
    opportunityTitle: 'Community Food Rescue',
    title: 'Inspect refrigeration temperatures & dairy lot numbers',
    description: 'Audit cool storage temperatures and ensure FIFO rotation for 180 yogurt cartons.',
    assignedToVolunteerId: 'vol-103',
    assignedToVolunteerName: 'Sarah Jenkins',
    status: 'done',
    priority: 'high',
    dueDate: '2026-11-14',
    commentsCount: 2
  }
];

export const initialParticipationHistory: ParticipationRecord[] = [
  {
    id: 'hist-1',
    opportunityId: 'opp-3',
    opportunityTitle: 'Community Food Rescue, Grocery Sorting & Drive-Thru Distribution',
    ngoName: 'NourishAll Community Pantry',
    ngoCategory: 'Hunger Relief',
    completedDate: '2026-11-14',
    hoursLogged: 3.5,
    status: 'verified',
    role: 'Pantry Logistics Volunteer',
    impactMetric: '140 food boxes packed and distributed to local families',
    supervisorName: 'Elena Rostova (Distribution Director)',
    certificateId: 'cert-nourish-2026'
  },
  {
    id: 'hist-2',
    opportunityId: 'opp-1',
    opportunityTitle: 'Introductory Python & Scratch Workshop Facilitator',
    ngoName: 'CodeForHope Foundation',
    ngoCategory: 'Education & Youth',
    completedDate: '2026-11-07',
    hoursLogged: 4.0,
    status: 'verified',
    role: 'Lead Breakout Mentor',
    impactMetric: 'Instructed 12 students through interactive turtle graphics games',
    supervisorName: 'Marcus Vance (Program Lead)',
    certificateId: 'cert-code-2026-1'
  },
  {
    id: 'hist-3',
    opportunityId: 'opp-2',
    opportunityTitle: 'Golden Gate Coastal Scrub Dune Planting',
    ngoName: 'GreenEarth Alliance',
    ngoCategory: 'Environment & Climate',
    completedDate: '2026-10-24',
    hoursLogged: 4.5,
    status: 'verified',
    role: 'Field Crew Volunteer',
    impactMetric: 'Planted 45 indigenous lupine shrubs on coastal dunes',
    supervisorName: 'Chloe Bennett (Lead Ecologist)',
    certificateId: 'cert-green-2026-3'
  },
  {
    id: 'hist-4',
    opportunityId: 'opp-4',
    opportunityTitle: 'Student Learning Management System Accessibility Audit',
    ngoName: 'CodeForHope Foundation',
    ngoCategory: 'Tech for Good',
    completedDate: '2026-10-15',
    hoursLogged: 5.0,
    status: 'verified',
    role: 'Frontend Contributor',
    impactMetric: 'Fixed 18 WCAG 2.1 AA keyboard navigation contrast bugs',
    supervisorName: 'Marcus Vance (Program Lead)',
    certificateId: 'cert-code-2026-2'
  }
];

export const initialReviews: FeedbackReview[] = [
  {
    id: 'rev-1',
    opportunityId: 'opp-3',
    opportunityTitle: 'Community Food Rescue & Sorting',
    fromType: 'ngo',
    fromName: 'NourishAll Community Pantry',
    fromAvatar: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&auto=format&fit=crop&q=80',
    toName: 'Maya Chen',
    rating: 5,
    tags: ['Super Punctual', 'Energetic', 'Team Player', 'Detail Oriented'],
    comment: 'Maya was a beacon of positive energy! She coordinated the dry pantry packaging station with speed and care, making sure every senior food hamper was balanced.',
    date: '2026-11-14',
    verifiedParticipation: true
  },
  {
    id: 'rev-2',
    opportunityId: 'opp-1',
    opportunityTitle: 'Python & Web Development Mentor',
    fromType: 'ngo',
    fromName: 'CodeForHope Foundation',
    fromAvatar: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=150&auto=format&fit=crop&q=80',
    toName: 'Maya Chen',
    rating: 5,
    tags: ['Patient Teacher', 'Deep Tech Knowledge', 'Empathetic', 'Inspiring'],
    comment: 'Our high school students raved about how clear Maya explained coding functions. She took time with timid learners and had them cheering when their code ran!',
    date: '2026-11-08',
    verifiedParticipation: true
  },
  {
    id: 'rev-3',
    opportunityId: 'opp-2',
    opportunityTitle: 'Coastal Native Plant Restoration',
    fromType: 'volunteer',
    fromName: 'Maya Chen',
    fromAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
    toName: 'GreenEarth Alliance',
    rating: 5,
    tags: ['Well Organized', 'Great Tool Briefing', 'Inspiring Mission'],
    comment: 'GreenEarth provided thorough safety guidelines, top quality planting gear, and gave an eye-opening lecture on local watershed conservation.',
    date: '2026-10-25',
    verifiedParticipation: true
  }
];

export const initialCertificates: Certificate[] = [
  {
    id: 'cert-code-2026-1',
    verificationCode: 'VM-CFH-2026-8842',
    volunteerName: 'Maya Chen',
    volunteerEmail: 'maya.chen@example.org',
    ngoName: 'CodeForHope Foundation',
    opportunityTitle: 'Introductory Python & Scratch Workshop Facilitator',
    category: 'Education & Youth',
    hoursCompleted: 24.5,
    issueDate: '2026-11-08',
    completionDate: '2026-11-07',
    signatoryName: 'Dr. Marcus Vance, Ph.D.',
    signatoryTitle: 'Executive Director, CodeForHope'
  },
  {
    id: 'cert-nourish-2026',
    verificationCode: 'VM-NAP-2026-3109',
    volunteerName: 'Maya Chen',
    volunteerEmail: 'maya.chen@example.org',
    ngoName: 'NourishAll Community Pantry',
    opportunityTitle: 'Community Food Rescue, Grocery Sorting & Drive-Thru Distribution',
    category: 'Hunger Relief',
    hoursCompleted: 18.0,
    issueDate: '2026-11-15',
    completionDate: '2026-11-14',
    signatoryName: 'Elena Rostova, MSW',
    signatoryTitle: 'Director of Community Operations'
  }
];

export const initialApplications: Application[] = [
  {
    id: 'app-1',
    opportunityId: 'opp-1',
    opportunityTitle: 'Weekend Python & Web Development Mentor for High Schoolers',
    volunteerId: 'vol-101',
    volunteerName: 'Maya Chen',
    volunteerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
    volunteerEmail: 'maya.chen@example.org',
    volunteerExperience: 'Intermediate',
    appliedAt: '2026-11-12',
    status: 'accepted',
    notes: 'Super excited to mentor high schoolers in Python & HTML/CSS! I have taught weekend workshops previously.',
    matchScore: 97,
    matchBreakdown: {
      overallScore: 97,
      skillsScore: 98,
      interestsScore: 100,
      availabilityScore: 95,
      experienceScore: 100,
      locationScore: 92,
      matchHighlights: ['Direct skill match: Python, Web Development, Teaching', 'Fits Saturday morning slot', 'Aligned with Education cause'],
      growthOpportunities: ['Gain leadership as lead classroom mentor'],
      matchedSkills: ['Python', 'Web Development', 'Teaching & Tutoring'],
      missingSkills: []
    },
    assignedShiftId: 'shift-101'
  },
  {
    id: 'app-2',
    opportunityId: 'opp-1',
    opportunityTitle: 'Weekend Python & Web Development Mentor for High Schoolers',
    volunteerId: 'vol-202',
    volunteerName: 'David Kim',
    volunteerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&auto=format&fit=crop&q=80',
    volunteerEmail: 'david.kim@example.com',
    volunteerExperience: 'Beginner',
    appliedAt: '2026-11-13',
    status: 'pending',
    notes: 'CS sophomore student wanting to give back and help younger kids get into coding.',
    matchScore: 84,
    matchBreakdown: {
      overallScore: 84,
      skillsScore: 80,
      interestsScore: 90,
      availabilityScore: 90,
      experienceScore: 80,
      locationScore: 88,
      matchHighlights: ['Skills: Web Development, Python', 'Available Saturdays'],
      growthOpportunities: ['Teaching practice with junior coders'],
      matchedSkills: ['Python', 'Web Development'],
      missingSkills: ['Teaching & Tutoring']
    }
  },
  {
    id: 'app-3',
    opportunityId: 'opp-2',
    opportunityTitle: 'Urban Native Tree Planting & Coastal Biodiversity Restoration',
    volunteerId: 'vol-303',
    volunteerName: 'Aisha Robinson',
    volunteerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80',
    volunteerEmail: 'aisha.r@example.com',
    volunteerExperience: 'Intermediate',
    appliedAt: '2026-11-14',
    status: 'accepted',
    notes: 'Environmental science enthusiast with past experience in habitat restoration.',
    matchScore: 93,
    matchBreakdown: {
      overallScore: 93,
      skillsScore: 90,
      interestsScore: 100,
      availabilityScore: 95,
      experienceScore: 100,
      locationScore: 90,
      matchHighlights: ['Passionate about Environment & Climate', 'Sunday availability', 'First Aid certified'],
      growthOpportunities: ['Habitat mapping'],
      matchedSkills: ['Event Coordination', 'First Aid / CPR'],
      missingSkills: []
    },
    assignedShiftId: 'shift-201'
  }
];

export const ALL_SKILLS_LIST = [
  'Web Development',
  'Python',
  'Teaching & Tutoring',
  'Graphic Design',
  'Social Media',
  'Event Coordination',
  'First Aid / CPR',
  'Food Distribution',
  'Animal Care',
  'Carpentry & Construction',
  'Public Speaking',
  'Data Analysis',
  'Grant Writing',
  'Mental Health Support',
  'Language Translation',
  'Photography & Video',
  'Legal & Advocacy'
];

export const ALL_CAUSES_LIST = [
  'Education & Youth',
  'Environment & Climate',
  'Hunger Relief',
  'Animal Welfare',
  'Healthcare & Mental Health',
  'Homelessness Support',
  'Senior Citizens',
  'Tech for Good',
  'Disaster Relief',
  'Community Development',
  'Arts & Culture'
];
