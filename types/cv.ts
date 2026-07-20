export type CvLanguage = "mn" | "en";

export type CvSectionStatus = "empty" | "draft" | "complete";

export type CvPersonal = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  photoUrl?: string;
};

export type CvExperience = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type CvEducation = {
  id: string;
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
};

export type CvData = {
  personal: CvPersonal;
  experience: CvExperience[];
  education: CvEducation[];
  skills: string[];
  languages: string[];
  certifications: string[];
  projects: string[];
  references: string[];
};

export type CvRecord = {
  id: string;
  userId: string;
  title: string;
  language: CvLanguage;
  templateId: string;
  data: CvData;
  updatedAt: string;
  sectionStatus: Record<keyof CvData, CvSectionStatus>;
};

export type CvTemplate = {
  id: string;
  name: string;
  category: string;
  description: string;
  isPremium: boolean;
};
