export interface Course {
  id: string;
  title: string;
  author: string; // client/company
  rating: number; // project rating/stars
  lessons: number; // number of modular files/views
  duration: string; // duration of build e.g., "1w", "3w"
  students: string; // user reach e.g. "12.5K users"
  category: 'web' | 'design' | 'data' | 'mobile' | 'marketing';
  iconColor: string;
  imageBg: string;
  description: string; // project details
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'; // project complexity
  syllabus: string[]; // project milestones
  siteUrl?: string; // real deployment URL
  githubUrl?: string; // real repo or showcase URL
  techs?: string[]; // technologies and tools used e.g. ['react', 'typescript']
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  name: string;
  role: string;
  avatarChar: string;
  avatarBg: string;
}
