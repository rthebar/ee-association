// Shared content for the EE Association · CET site.
// Edit this file to update events, placement posters, manifesto commitments and pillars.
(function (root) {
  const content = {
    eventGroups: [
      {
        id: "workshops",
        tag: "01 // HANDS-ON SESSIONS",
        title: "Technical Workshops",
        items: [
          {
            title: "PCB Design & Fabrication",
            kind: "Workshop",
            blurb:
              "Hands-on sessions on KiCad, schematic capture, and etching boards we only read about in class.",
            tip: "Try sketching an LED circuit before the session.",
            date: "Date TBA",
            status: "Registration Open",
          },
          {
            title: "MATLAB & Simulink Bootcamp",
            kind: "Bootcamp",
            blurb:
              "Model power systems and control loops from scratch with guided lab exercises.",
            tip: "Start by predicting how a change in gain will affect the response.",
            date: "Date TBA",
            status: "Upcoming",
          },
          {
            title: "Embedded Systems & ESP32",
            kind: "Workshop",
            blurb:
              "Sensors, MQTT protocols, and real-time firmware debugging on microcontrollers.",
            tip: "Explore how serial logs can help isolate a firmware issue.",
            date: "Date TBA",
            status: "Upcoming",
          },
          {
            title: "PLC & Industrial Automation",
            kind: "Workshop",
            blurb:
              "Ladder logic programming and relay wiring fundamentals for industrial control.",
            tip: "Sketch a start-stop circuit and identify which contact keeps the output active.",
            date: "Date TBA",
            status: "Upcoming",
          },
        ],
      },
      {
        id: "innovations",
        tag: "02 // BUILD & PITCH",
        title: "Innovations & Ideas",
        items: [
          {
            title: "Idea Pitch & Prototyping",
            kind: "Technical Event",
            blurb:
              "Bring a half-baked idea. Leave with a team, mentorship, and a plan to build it.",
            date: "Date TBA",
            status: "Registration Open",
          },
          {
            title: "Hardware Hackathon",
            kind: "Competition",
            blurb:
              "24-hour sprint to solve campus and energy challenges using core EEE hardware.",
            date: "Date TBA",
            status: "Upcoming",
          },
          {
            title: "Project Expo & Demo Day",
            kind: "Showcase",
            blurb:
              "Open-floor exhibition of student prototypes, mini-projects, and final-year builds.",
            date: "Date TBA",
            status: "Upcoming",
          },
          {
            title: "TESLA 8.0",
            kind: "Tech fest",
            blurb:
              "The annual EEE technical festival of the Electrical Department, bringing both associations together to carry forward the department’s legacy.",
            date: "Date TBA",
            status: "Upcoming",
          },
        ],
      },
      {
        id: "community",
        tag: "03 // DEPARTMENT LIFE",
        title: "Community Activities",
        items: [
          {
            title: "EEE Connect: Alumni Talk",
            kind: "Student Initiative",
            blurb:
              "Candid conversations with CET alumni in core electrical, tech, and higher studies.",
            date: "Date TBA",
            status: "Registration Open",
          },
          {
            title: "Peer Learning Circles",
            kind: "Student Initiative",
            blurb:
              "Senior-led study jams, GATE prep discussions, and lab troubleshooting sessions.",
            date: "Date TBA",
            status: "Ongoing",
          },
          {
            title: "Batch Meets & Cultural Night",
            kind: "Community",
            blurb:
              "Department-wide gatherings that bring every semester together beyond the timetable.",
            date: "Date TBA",
            status: "Upcoming",
          },
        ],
      },
    ],
    placementPosters: [
      {
        title: "Placement Drive Announcements",
        kind: "Recruitment",
        blurb:
          "Official posters for upcoming campus recruitment drives and company registration deadlines.",
        status: "Poster coming soon",
      },
      {
        title: "Internship Opportunities",
        kind: "Internships",
        blurb:
          "Internship openings and application posters shared by recruiters and alumni.",
        status: "Poster coming soon",
      },
      {
        title: "Placement Prep & Guidance",
        kind: "Preparation",
        blurb:
          "Resume, aptitude, and interview preparation sessions for final-year students.",
        status: "Poster coming soon",
      },
      {
        title: "Placement Highlights",
        kind: "Showcase",
        blurb:
          "A wall of memories and milestones from past placement seasons at CET EEE.",
        status: "Poster coming soon",
      },
    ],
    manifesto: [
      {
        slug: "elite",
        title: "ELITE",
        subtitle: "Electrical Learning & Industry Training Experience",
        group: "Technical",
        short:
          "Connect electrical engineering coursework with industry training.",
        description:
          "A structured, year-round platform to help every EEE student move from classroom learning towards industry readiness.",
        activities: [
          "Talk sessions on GATE, higher studies and other career paths",
          "EEE Connect: interactions with alumni and professionals",
          "Mock test sessions",
          "Industrial visits and training at research and technology institutions",
        ],
        icon: "M3 20V9L10 5V10L17 6V11H21V20ZM7 15H9M13 15H15",
      },
      {
        slug: "newsletter",
        title: "EEE Monthly Newsletter",
        subtitle: "A monthly window into the department",
        group: "Publications",
        short:
          "Collect department news, student work and upcoming events in a monthly edition.",
        description:
          "Publish monthly technical updates, EEE news, and student and faculty achievements to keep the department informed.",
        activities: [
          "Monthly EEE and technology updates",
          "Student and faculty achievements",
          "Department news and announcements",
        ],
        icon: "M3 4H18V20H3ZM18 8H21V20H18M6 8H15M6 12H10V16H6ZM12 12H15M12 16H15",
      },
      {
        slug: "spark",
        title: "SPARK",
        subtitle: "Workshop Series",
        group: "Technical",
        short:
          "Run hands-on sessions on circuit design, simulation, embedded systems and automation.",
        description:
          "A series of hands-on workshops focused on career development and practical skills, led by seniors and industry experts.",
        activities: [
          "Practical, hands-on technical workshops",
          "Career-focused sessions",
          "Sessions led by seniors and industry experts",
        ],
        icon: "M14 2L4 14H11L9 22L20 9H13Z",
        link: { href: "/technical/", label: "Explore workshops" },
      },
      {
        slug: "grid",
        title: "GRID 6.0",
        subtitle: "Official EEE Department Magazine",
        group: "Publications",
        short: "Publish the next edition of the department magazine.",
        description:
          "Give students and faculty a platform to showcase technical activities, project features, creative work and achievements from every batch.",
        activities: [
          "Technical activities and project features",
          "Creative contributions",
          "Achievements from every batch",
        ],
        icon: "M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20",
      },
      {
        slug: "website",
        title: "EEE Website",
        subtitle: "One official digital home for the department",
        group: "Technical",
        short:
          "Bring announcements, academic material and association activities together online.",
        description:
          "Build an official EEE department website with event updates, resources and project showcases, making information accessible to every student.",
        activities: [
          "Department event updates",
          "Useful academic and technical resources",
          "Student project showcases",
        ],
        icon: "M2 4H22V20H2ZM2 9H22M5 6.5H7M10 12L7 15L10 18M14 12L17 15L14 18",
      },
      {
        slug: "tesla",
        title: "TESLA 8.0",
        subtitle: "Annual EEE Technical Fest",
        group: "Technical",
        short: "Organise the department’s annual technical festival.",
        description:
          "Organise TESLA 8.0, the annual technical fest of the Electrical Department, bringing both associations together to carry forward the department’s legacy.",
        activities: [
          "Technical events and competitions",
          "Workshops",
          "Cultural programmes",
          "Joint participation of both associations",
        ],
        icon: "M2 12H6L10 3L14 21L18 12H22",
        link: { href: "/events/", label: "Explore events" },
      },
      {
        slug: "cultural",
        title: "Electrical Cultural Events",
        subtitle: "Building a stronger department community",
        group: "Student life",
        short:
          "Bring students from different batches together through cultural programmes.",
        description:
          "Organise department-wide cultural events for students and faculty, strengthening the sense of community across batches.",
        activities: [
          "Iftar",
          "Farewell",
          "Onam celebrations",
          "Department night",
        ],
        icon: "M8 17V6L20 3V14M8 10L20 7M8 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 14a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
        link: { href: "/cultural/", label: "Cultural programmes" },
      },
      {
        slug: "sports",
        title: "Electrical Sports League",
        subtitle: "Inter-batch participation and unity",
        group: "Student life",
        short:
          "Organise inter-batch sports and encourage wider student participation.",
        description:
          "Conduct the annual EEE sports league to encourage inter-batch participation and strengthen department unity.",
        activities: [
          "Annual department sports league",
          "Inter-batch participation",
          "Activities that build team spirit",
        ],
        icon: "M6 3H18V9Q18 15 12 15Q6 15 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V21M7 21H17",
      },
      {
        slug: "maintenance",
        title: "Department Maintenance",
        subtitle: "Improving everyday facilities",
        group: "Facilities",
        short: "Address maintenance needs in shared department spaces.",
        description:
          "Work towards necessary department maintenance and cleaner, more usable shared facilities.",
        activities: [
          "Washroom hygiene",
          "Water filters",
          "Installation of proper dustbins",
        ],
        icon: "M20 3L15 8L16 10L18 11L22 7Q23 15 15 15L7 23L2 18L10 10Q8 2 16 2",
      },
      {
        slug: "amenities",
        title: "Amenities Centre & Sanitary Facility Improvement",
        subtitle: "Better facilities and essential support",
        group: "Facilities",
        short:
          "Improve the amenities centre and sanitary facilities students use every day.",
        description:
          "Improve the existing ladies’ amenities centre by providing essential facilities and ensuring safe, hygienic sanitary-waste disposal.",
        activities: [
          "Essential medicines",
          "Hot water bag",
          "Safe and hygienic sanitary-waste disposal",
        ],
        icon: "M12 2Q4 12 5 16A7 7 0 0 0 19 16Q20 12 12 2ZM9 15Q9 18 12 18",
      },
      {
        slug: "women-tech",
        title: "Women in Tech",
        subtitle: "A platform for women in technology",
        group: "Student life",
        short:
          "Create a platform for women in the department to share technical work and experience.",
        description:
          "Create a dedicated platform that encourages women to showcase their talents and actively participate in technology.",
        activities: [
          "A platform to showcase talents",
          "Encouraging active participation in technology",
        ],
        icon: "M16 9A5 5 0 1 1 6 9A5 5 0 1 1 16 9M11 14V22M7 18H15M19 2V8M16 5H22",
      },
    ],
    pillars: [
      {
        tag: "01",
        title: "Technical programmes",
        text: "Hands-on workshops, hackathons, and project showcases that go beyond the syllabus.",
      },
      {
        tag: "02",
        title: "Student initiatives",
        text: "Peer learning, alumni conversations, and career guidance led by students for students.",
      },
      {
        tag: "03",
        title: "Department community",
        text: "Cultural nights, sports, and shared spaces that bring every batch together.",
      },
    ],
  };
  if (typeof module !== "undefined" && module.exports) module.exports = content;
  root.content = content;
})(typeof globalThis !== "undefined" ? globalThis : this);
