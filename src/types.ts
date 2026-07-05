export interface SchoolConfig {
  name: string;
  board: string; // CBSE, ICSE, State Board, IB, etc.
  phone: string;
  email: string;
  address: string;
  timing: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export interface AcademicProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ageGroup: string;
  ratio: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  category: 'campus' | 'academics' | 'sports' | 'activities';
  title: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  relation: string; // "Parent of Class 4 Student", etc.
  text: string;
  rating: number;
}

export const DEFAULT_SCHOOL_CONFIG: SchoolConfig = {
  name: "Your School Name",
  board: "CBSE & State Board Affiliated",
  phone: "+91 98765 XXXXX",
  email: "admissions@yourschool.edu.in",
  address: "123, School Campus Road, Knowledge City, India",
  timing: "Mon - Sat: 8:00 AM - 2:00 PM",
  primaryColor: "#1e3a8a", // Navy Blue
  secondaryColor: "#3b82f6", // Sky Blue
  accentColor: "#f59e0b", // Gold
};

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: "pre-primary",
    title: "Pre Primary",
    subtitle: "Nursery to UKG",
    description: "Activity-based playway method focusing on sensory learning, cognitive skills, basic numeracy, literacy, and social habits in a gentle, caring setting.",
    ageGroup: "3 - 5 Years",
    ratio: "15:1 Student-Teacher"
  },
  {
    id: "primary",
    title: "Primary School",
    subtitle: "Class 1 - 5",
    description: "Strong foundational learning in core subjects (English, Hindi, Math, Science) paired with creative expressions, ethics, and environmental awareness.",
    ageGroup: "6 - 10 Years",
    ratio: "25:1 Student-Teacher"
  },
  {
    id: "middle-school",
    title: "Middle School",
    subtitle: "Class 6 - 8",
    description: "Transitioning to logical reasoning, critical thinking, and structured sciences. Introduction to computer science, foreign languages, and sports clubs.",
    ageGroup: "11 - 13 Years",
    ratio: "30:1 Student-Teacher"
  },
  {
    id: "secondary",
    title: "Secondary School",
    subtitle: "Class 9 - 10",
    description: "Rigorous academic planning preparing students for board exams. Heavy focus on analytical problem-solving, laboratory practicals, and leadership skills.",
    ageGroup: "14 - 15 Years",
    ratio: "30:1 Student-Teacher"
  },
  {
    id: "senior-secondary",
    title: "Senior Secondary",
    subtitle: "Class 11 - 12",
    description: "Specialized streams in Science (PCM/PCB), Commerce, and Humanities. Personalized mentoring, competitive exam coaching (JEE/NEET), and career counseling.",
    ageGroup: "16 - 17 Years",
    ratio: "25:1 Student-Teacher"
  }
];

export const FACILITIES: Facility[] = [
  {
    id: "smart-classes",
    name: "Smart Classrooms",
    description: "Spacious classrooms equipped with interactive smartboards, ergonomic seating, and projectors for multimedia visual learning.",
    iconName: "MonitorPlay"
  },
  {
    id: "science-labs",
    name: "Science Labs",
    description: "State-of-the-art physics, chemistry, and biology labs with safe equipment and dedicated workstations for hands-on experimentation.",
    iconName: "FlaskConical"
  },
  {
    id: "computer-labs",
    name: "Computer Labs",
    description: "High-speed internet-connected IT suites with modern desktops, programming toolkits, and guided cybersecurity training.",
    iconName: "Cpu"
  },
  {
    id: "library",
    name: "Library",
    description: "A peaceful sanctuary of knowledge housing over 15,000+ books, academic journals, digital e-readers, and study alcoves.",
    iconName: "BookOpen"
  },
  {
    id: "sports-complex",
    name: "Sports Complex",
    description: "International standard playgrounds for cricket, football, basketball court, athletic track, and indoor table tennis facilities.",
    iconName: "Trophy"
  },
  {
    id: "music-dance",
    name: "Music & Dance Studio",
    description: "Accoustically treated training spaces with acoustic instruments, synthesisers, and mirrors for traditional and contemporary dance.",
    iconName: "Music"
  },
  {
    id: "transport",
    name: "Safe Transport",
    description: "GPS-enabled, camera-secured school buses traversing all major routes with verification alerts and trained helpers.",
    iconName: "Bus"
  },
  {
    id: "medical-room",
    name: "Medical Room",
    description: "Fully equipped clinic with a certified resident nurse, emergency first-aid supplies, and active tie-ups with nearby hospitals.",
    iconName: "HeartPulse"
  },
  {
    id: "security",
    name: "CCTV Security",
    description: "24/7 smart security guards, boundary controls, and complete 360° CCTV camera coverage across all corridors and gates.",
    iconName: "ShieldCheck"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    category: "sports",
    title: "Annual Sports Day Sprint",
    imageUrl: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g2",
    category: "academics",
    title: "Interactive Physics Practical",
    imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g3",
    category: "campus",
    title: "Modern Library Reading Hall",
    imageUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g4",
    category: "activities",
    title: "Annual Cultural Fest Performance",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g5",
    category: "academics",
    title: "Collaborative Coding Lab",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g6",
    category: "activities",
    title: "Morning Assembly & Prayer",
    imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Rajesh Sharma",
    role: "Senior Cardiologist",
    relation: "Father of Aarav, Class 9",
    text: "The holistic balance of standard textbook science and modern computer skills is unmatched. Our child has improved tremendously in academics, speech-making, and general analytical confidence.",
    rating: 5
  },
  {
    id: "t2",
    name: "Meera Deshmukh",
    role: "Software Consultant",
    relation: "Mother of Riya, Class 5",
    text: "The teachers here are extraordinarily patient and supportive. They don't just teach children; they inspire them to seek answers. The campus is absolutely safe and transport notifications are punctual.",
    rating: 5
  },
  {
    id: "t3",
    name: "Colonel V. K. Singh",
    role: "Indian Army (Retd.)",
    relation: "Grandparent of Samar, Class 2",
    text: "What impresses me most is the emphasis on moral discipline and Indian values, integrated with globally recognized infrastructure. It's truly a place that creates strong-character leaders of tomorrow.",
    rating: 5
  }
];
