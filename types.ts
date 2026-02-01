
export interface ItineraryDay {
  day: string;
  title: string;
  location: string;
  weather?: string;
  content: string;
  image: string;
}

export interface ProgramRoute {
  id: string;
  routeName: string;
  days: ItineraryDay[];
}

export interface Article {
  id: string;
  title: string;
  category: string;
  publishDate: string;
  readTime: string;
  image: string;
  summary: string;
  content: string;
  tags: string[];
}

export interface Program {
  id: string;
  title: string;
  country: string;
  city: string;
  ageRange: string;
  duration: string;
  price: string;
  type: ProgramType;
  image: string;
  description: string;
  highlights: string[];
  subjects?: string[];
  optionalRoutes?: ProgramRoute[];
  itinerary: ItineraryDay[]; 
  schoolInfo: { 
    name: string; 
    desc: string; 
    facilities: string[];
    images: string[];
    establishedYear?: string;
    classroomCount?: number;
    studentCapacity?: string;
    minAge?: number;
    locationDetail?: string;
    metroInfo?: string;
    busLines?: string;
    courseTypes?: string[];
    afterSchoolActivities?: string[];
  };
  climateInfo?: {
    season: string;
    min: string;
    max: string;
    avg: string;
    icon?: string;
  }[];
  faqs: { category: string; q: string; a: string }[];
  livingInfo: { 
    type: string; 
    desc: string; 
    items: string[];
    images: string[];
  };
  evaluations: { 
    name: string; 
    score: number; 
    comment: string; 
    date: string;
    avatar?: string;
  }[];
  calcConfig?: {
    registrationFee: number;
    weeklyTuition: number;
    accommodationTypes: { label: string; weeklyPrice: number }[];
    insuranceDaily: number;
  };
}

export enum ProgramType {
  SPAIN_SPECIAL = "西班牙夏季主打",
  NZ_ACADEMIC = "紐西蘭純學術",
  KOREA_DANCE = "韓國街舞營",
  LONG_TERM = "長期留學",
  SHORT_TERM = "短期遊學",
  MICRO_STUDY = "微留學"
}

export interface NewsItem {
  id: string;
  date: string;
  category: '公告' | '講座' | '優惠' | '重要';
  title: string;
  summary: string;
  content?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  languages: string[];
  experience: string;
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  image: string;
  ageCountry: string;
}

export interface FAQItem {
  id?: string;
  category: string;
  question: string;
  answer: string;
}
