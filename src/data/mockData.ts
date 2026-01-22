export interface Caregiver {
  id: string;
  name: string;
  photo: string;
  qualification: string;
  experience: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  pricePerDay: number;
  languages: string[];
  specializations: string[];
  bio: string;
  certifications: string[];
  availability: 'Available' | 'Busy' | 'On Leave';
}

export const caregivers: Caregiver[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    photo: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    qualification: 'BSc Nursing',
    experience: 8,
    rating: 4.9,
    reviewCount: 127,
    verified: true,
    pricePerDay: 2500,
    languages: ['Hindi', 'English', 'Punjabi'],
    specializations: ['Elder Care', 'Post-Surgery Care', 'Physiotherapy Support'],
    bio: 'Experienced and compassionate nurse with 8 years of experience in home healthcare. Specialized in elderly care and post-operative recovery. Dedicated to providing dignified and respectful care.',
    certifications: ['BSc Nursing', 'CPR Certified', 'Elderly Care Specialist', 'Diabetes Management'],
    availability: 'Available',
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    photo: 'https://images.unsplash.com/photo-1698465281093-9f09159733b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    qualification: 'GNM',
    experience: 5,
    rating: 4.8,
    reviewCount: 89,
    verified: true,
    pricePerDay: 2200,
    languages: ['Hindi', 'English'],
    specializations: ['ICU Care', 'Ventilator Management', 'Critical Care'],
    bio: 'Dedicated male nurse with extensive ICU experience. Committed to patient comfort and family peace of mind. Available for 24-hour care.',
    certifications: ['GNM', 'Critical Care Certified', 'BLS Certified'],
    availability: 'Available',
  },
  {
    id: '3',
    name: 'Meera Patel',
    photo: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    qualification: 'BSc Nursing',
    experience: 12,
    rating: 5.0,
    reviewCount: 203,
    verified: true,
    pricePerDay: 3000,
    languages: ['Hindi', 'English', 'Gujarati', 'Marathi'],
    specializations: ['Pediatric Care', 'Newborn Care', 'Medical Nanny'],
    bio: 'Senior nursing professional with over a decade of experience in pediatric and newborn care. Known for gentle, caring approach and excellent communication with families.',
    certifications: ['BSc Nursing', 'Pediatric Specialist', 'Newborn Care', 'Lactation Consultant'],
    availability: 'Available',
  },
  {
    id: '4',
    name: 'Anjali Reddy',
    photo: 'https://images.unsplash.com/photo-1765896387387-0538bc9f997e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    qualification: 'GNM',
    experience: 6,
    rating: 4.7,
    reviewCount: 94,
    verified: true,
    pricePerDay: 2300,
    languages: ['Hindi', 'English', 'Telugu', 'Tamil'],
    specializations: ['Stroke Care', 'Mobility Support', 'Physiotherapy'],
    bio: 'Caring and patient nurse experienced in stroke recovery and mobility support. Helps patients regain independence with compassion and expertise.',
    certifications: ['GNM', 'Stroke Care Training', 'Physiotherapy Assistant'],
    availability: 'Busy',
  },
  {
    id: '5',
    name: 'Suresh Singh',
    photo: 'https://images.unsplash.com/photo-1698465281093-9f09159733b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    qualification: 'ANM',
    experience: 10,
    rating: 4.9,
    reviewCount: 156,
    verified: true,
    pricePerDay: 2400,
    languages: ['Hindi', 'English', 'Punjabi'],
    specializations: ['Bedridden Care', 'Wound Care', 'Catheter Care'],
    bio: 'Experienced in comprehensive bedridden patient care. Skilled in wound dressing, catheter management, and maintaining patient dignity and comfort.',
    certifications: ['ANM', 'Wound Care Specialist', 'Infection Control'],
    availability: 'Available',
  },
  {
    id: '6',
    name: 'Kavita Desai',
    photo: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    qualification: 'BSc Nursing',
    experience: 7,
    rating: 4.8,
    reviewCount: 112,
    verified: true,
    pricePerDay: 2600,
    languages: ['Hindi', 'English', 'Gujarati'],
    specializations: ['Dementia Care', 'Alzheimer Support', 'Elder Care'],
    bio: 'Specialized in dementia and Alzheimer care. Patient, understanding, and trained in memory care techniques. Creates a safe, comforting environment.',
    certifications: ['BSc Nursing', 'Dementia Care Certified', 'Memory Care Training'],
    availability: 'Available',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  careType: string;
  rating: number;
  text: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Ramesh Gupta',
    photo: 'https://images.unsplash.com/photo-1580605587359-bca3e3683db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
    careType: 'Elder Care',
    rating: 5,
    text: 'Priya took care of my father after his hip surgery. Her dedication and compassion made recovery so much easier for our family. Highly recommended!',
    location: 'Mumbai, Maharashtra',
  },
  {
    id: '2',
    name: 'Sunita Iyer',
    photo: 'https://images.unsplash.com/photo-1752084794888-0b27a762b6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
    careType: 'Post-Surgery Care',
    rating: 5,
    text: 'Finding a trustworthy caregiver was our biggest worry. CareConnect made it simple and safe. Meera was professional, caring, and part of our family.',
    location: 'Bangalore, Karnataka',
  },
  {
    id: '3',
    name: 'Arjun Malhotra',
    photo: 'https://images.unsplash.com/photo-1580605587359-bca3e3683db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
    careType: 'Critical Care',
    rating: 5,
    text: 'Rajesh provided 24-hour care for my mother in ICU recovery. His expertise and calm presence gave us peace of mind during a difficult time.',
    location: 'Delhi, NCR',
  },
];

export interface CareCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  popular?: boolean;
}

export const careCategories: CareCategory[] = [
  {
    id: 'elder-care',
    title: 'Elder Care',
    description: 'Compassionate care for elderly parents and family members',
    icon: 'heart',
    popular: true,
  },
  {
    id: 'post-surgery',
    title: 'Post-Surgery Care',
    description: 'Professional recovery support after surgical procedures',
    icon: 'activity',
    popular: true,
  },
  {
    id: 'injury-care',
    title: 'Injury Care',
    description: 'Specialized care for accident and injury recovery',
    icon: 'shield',
  },
  {
    id: 'medical-nanny',
    title: 'Medical Nanny',
    description: 'Trained caregivers for newborns and children',
    icon: 'baby',
    popular: true,
  },
  {
    id: 'critical-care',
    title: 'Critical Care',
    description: 'ICU-trained nurses for intensive medical needs',
    icon: 'heart-pulse',
  },
  {
    id: 'physiotherapy',
    title: 'Physiotherapy Support',
    description: 'Mobility and rehabilitation assistance',
    icon: 'dumbbell',
  },
];
