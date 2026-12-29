/* ------------------------------------------------------------------
   SITE CONTENT — edit this file to update the website.

   Poster images: set `photo` to a URL, e.g. '/posters/pcb-workshop.png'
   (put the file in public/posters/) or an external https:// image URL.
   Leave `photo: null` to show the 3:4 placeholder.

   `href` on a poster adds a clickable action (registration form, post,
   etc.). Leave it null until the link is ready.

   Manifesto progress: set `progress` to a number from 0 to 100, or null
   while the status is still being updated.
   ------------------------------------------------------------------ */

export interface NavItem {
  name: string
  to: string
}

export interface Poster {
  title: string
  kind: string
  blurb: string
  date: string
  status: string
  photo: string | null
  href?: string | null
}

export interface PosterCategory {
  id: string
  tag: string
  title: string
  items: Poster[]
}

export interface ManifestoItem {
  id: string
  title: string
  subtitle: string
  description: string
  activities: string[]
  progress: number | null
}

export interface ContactInfo {
  email: string | null
  instagram: string | null
  linkedin: string | null
  location: string
}

export const navigation: NavItem[] = [
  { name: 'Home', to: '#/' },
  { name: 'Events', to: '#/events' },
  { name: 'Placements', to: '#/placements' },
  { name: 'About', to: '#/about' },
  { name: 'Manifesto', to: '#/manifesto' },
]

export const eventCategories: PosterCategory[] = [
  {
    id: 'workshops',
    tag: '01 // HANDS-ON SESSIONS',
    title: 'Technical Workshops',
    items: [
      {
        title: 'PCB Design & Fabrication',
        kind: 'Workshop',
        blurb: 'Hands-on sessions on KiCad, schematic capture, and etching boards we only read about in class.',
        date: 'Date TBA',
        status: 'Registration Open',
        photo: null,
      },
      {
        title: 'MATLAB & Simulink Bootcamp',
        kind: 'Workshop',
        blurb: 'Model power systems and control loops from scratch with guided lab exercises.',
        date: 'Date TBA',
        status: 'Upcoming',
        photo: null,
      },
      {
        title: 'Embedded Systems & ESP32',
        kind: 'Workshop',
        blurb: 'Sensors, MQTT protocols, and real-time firmware debugging on microcontrollers.',
        date: 'Date TBA',
        status: 'Upcoming',
        photo: null,
      },
      {
        title: 'PLC & Industrial Automation',
        kind: 'Workshop',
        blurb: 'Ladder logic programming and relay wiring fundamentals for industrial control.',
        date: 'Date TBA',
        status: 'Upcoming',
        photo: null,
      },
    ],
  },
  {
    id: 'innovations',
    tag: '02 // BUILD & PITCH',
    title: 'Innovations & Ideas',
    items: [
      {
        title: 'Idea Pitch & Prototyping',
        kind: 'Technical Event',
        blurb: 'Bring a half-baked idea. Leave with a team, mentorship, and a plan to build it.',
        date: 'Date TBA',
        status: 'Registration Open',
        photo: null,
      },
      {
        title: 'Hardware Hackathon',
        kind: 'Competition',
        blurb: '24-hour sprint to solve campus and energy challenges using core EEE hardware.',
        date: 'Date TBA',
        status: 'Upcoming',
        photo: null,
      },
      {
        title: 'Project Expo & Demo Day',
        kind: 'Showcase',
        blurb: 'Open-floor exhibition of student prototypes, mini-projects, and final-year builds.',
        date: 'Date TBA',
        status: 'Upcoming',
        photo: null,
      },
    ],
  },
  {
    id: 'community',
    tag: '03 // DEPARTMENT LIFE',
    title: 'Community Activities',
    items: [
      {
        title: 'EEE Connect: Alumni Talk',
        kind: 'Student Initiative',
        blurb: 'Candid conversations with CET alumni in core electrical, tech, and higher studies.',
        date: 'Date TBA',
        status: 'Registration Open',
        photo: null,
      },
      {
        title: 'Peer Learning Circles',
        kind: 'Student Initiative',
        blurb: 'Senior-led study jams, GATE prep discussions, and lab troubleshooting sessions.',
        date: 'Date TBA',
        status: 'Ongoing',
        photo: null,
      },
      {
        title: 'Batch Meets & Cultural Night',
        kind: 'Community',
        blurb: 'Department-wide gatherings that bring every semester together beyond the timetable.',
        date: 'Date TBA',
        status: 'Upcoming',
        photo: null,
      },
    ],
  },
]

export const placementCategories: PosterCategory[] = [
  {
    id: 'placement-posters',
    tag: '01 // CAMPUS RECRUITMENT',
    title: 'Placement Posters',
    items: [
      {
        title: 'Placement Drive Announcements',
        kind: 'Recruitment',
        blurb: 'Official posters for upcoming campus recruitment drives and company registration deadlines.',
        date: 'Date TBA',
        status: 'Poster coming soon',
        photo: null,
      },
      {
        title: 'Internship Opportunities',
        kind: 'Internships',
        blurb: 'Internship openings and application posters shared by recruiters and alumni.',
        date: 'Date TBA',
        status: 'Poster coming soon',
        photo: null,
      },
      {
        title: 'Placement Prep & Guidance',
        kind: 'Preparation',
        blurb: 'Resume, aptitude, and interview preparation sessions for final-year students.',
        date: 'Date TBA',
        status: 'Poster coming soon',
        photo: null,
      },
      {
        title: 'Placement Highlights',
        kind: 'Showcase',
        blurb: 'A wall of memories and milestones from past placement seasons at CET EEE.',
        date: 'Date TBA',
        status: 'Poster coming soon',
        photo: null,
      },
    ],
  },
]

export const manifesto: ManifestoItem[] = [
  {
    id: 'elite',
    title: 'ELITE',
    subtitle: 'Electrical Learning & Industry Training Experience',
    description: 'A structured, year-round platform to help every EEE student move from classroom learning towards industry readiness.',
    activities: [
      'Talk sessions on GATE, higher studies and other career paths',
      'EEE Connect: interactions with alumni and professionals',
      'Mock test sessions',
      'Industrial visits and training at research and technology institutions',
    ],
    progress: null,
  },
  {
    id: 'newsletter',
    title: 'EEE Monthly Newsletter',
    subtitle: 'A monthly window into the department',
    description: 'Publish monthly technical updates, EEE news, and student and faculty achievements to keep the department informed.',
    activities: [
      'Monthly EEE and technology updates',
      'Student and faculty achievements',
      'Department news and announcements',
    ],
    progress: null,
  },
  {
    id: 'spark',
    title: 'SPARK',
    subtitle: 'Workshop Series',
    description: 'A series of hands-on workshops focused on career development and practical skills, led by seniors and industry experts.',
    activities: [
      'Practical, hands-on technical workshops',
      'Career-focused sessions',
      'Sessions led by seniors and industry experts',
    ],
    progress: null,
  },
  {
    id: 'grid',
    title: 'GRID 6.0',
    subtitle: 'Official EEE Department Magazine',
    description: 'Give students and faculty a platform to showcase technical activities, project features, creative work and achievements from every batch.',
    activities: [
      'Technical activities and project features',
      'Creative contributions',
      'Achievements from every batch',
    ],
    progress: null,
  },
  {
    id: 'website',
    title: 'EEE Website',
    subtitle: 'One official digital home for the department',
    description: 'Build an official EEE department website with event updates, resources and project showcases, making information accessible to every student.',
    activities: [
      'Department event updates',
      'Useful academic and technical resources',
      'Student project showcases',
    ],
    progress: null,
  },
  {
    id: 'tesla',
    title: 'TESLA 8.0',
    subtitle: 'Annual EEE Technical Fest',
    description: 'Organise TESLA 8.0, the annual technical fest of the Electrical Department, bringing both associations together to carry forward the department’s legacy.',
    activities: [
      'Technical events and competitions',
      'Workshops',
      'Cultural programmes',
      'Joint participation of both associations',
    ],
    progress: null,
  },
  {
    id: 'cultural',
    title: 'Electrical Cultural Events',
    subtitle: 'Building a stronger department community',
    description: 'Organise department-wide cultural events for students and faculty, strengthening the sense of community across batches.',
    activities: [
      'Iftar',
      'Farewell',
      'Onam celebrations',
      'Department night',
    ],
    progress: null,
  },
  {
    id: 'sports',
    title: 'Electrical Sports League',
    subtitle: 'Inter-batch participation and unity',
    description: 'Conduct the annual EEE sports league to encourage inter-batch participation and strengthen department unity.',
    activities: [
      'Annual department sports league',
      'Inter-batch participation',
      'Activities that build team spirit',
    ],
    progress: null,
  },
  {
    id: 'maintenance',
    title: 'Department Maintenance',
    subtitle: 'Improving everyday facilities',
    description: 'Work towards necessary department maintenance and cleaner, more usable shared facilities.',
    activities: [
      'Washroom hygiene',
      'Water filters',
      'Installation of proper dustbins',
    ],
    progress: null,
  },
  {
    id: 'amenities',
    title: 'Amenities Centre & Sanitary Facility Improvement',
    subtitle: 'Better facilities and essential support',
    description: 'Improve the existing ladies’ amenities centre by providing essential facilities and ensuring safe, hygienic sanitary-waste disposal.',
    activities: [
      'Essential medicines',
      'Hot water bag',
      'Safe and hygienic sanitary-waste disposal',
    ],
    progress: null,
  },
  {
    id: 'women-tech',
    title: 'Women in Tech',
    subtitle: 'A platform for women in technology',
    description: 'Create a dedicated platform that encourages women to showcase their talents and actively participate in technology.',
    activities: [
      'A platform to showcase talents',
      'Encouraging active participation in technology',
    ],
    progress: null,
  },
]

/* Replace nulls with verified official links before publishing. */
export const contact: ContactInfo = {
  email: null, // e.g. 'eeassociation@cet.ac.in'
  instagram: null, // e.g. 'https://instagram.com/...'
  linkedin: null, // e.g. 'https://linkedin.com/company/...'
  location: 'College of Engineering Trivandrum',
}
