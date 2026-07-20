import type { CvTemplate } from "@/types/cv";

export const cvTemplates: CvTemplate[] = [
  {
    id: "simple-corporate",
    name: "Corporate",
    category: "Free",
    description: "Монгол ажил олгогчдод ойлгомжтой, цэвэр бүтэцтэй загвар.",
    isPremium: false,
  },
  {
    id: "modern-mn",
    name: "Modern MN",
    category: "Premium",
    description: "Зурагтай, хүчтэй гарчигтай, мэргэжлийн харагдах загвар.",
    isPremium: true,
  },
  {
    id: "student-start",
    name: "Student Start",
    category: "Free",
    description: "Оюутан, дадлага, анхны ажилд зориулсан хөнгөн загвар.",
    isPremium: false,
  },
];
