import type { CvRecord } from "@/types/cv";
import type { Order } from "@/types/payment";

export const sampleCv: CvRecord = {
  id: "cv_demo_001",
  userId: "user_demo_001",
  title: "Маркетингийн CV",
  language: "mn",
  templateId: "modern-mn",
  updatedAt: "2026-07-20T09:00:00.000Z",
  sectionStatus: {
    personal: "complete",
    experience: "draft",
    education: "complete",
    skills: "complete",
    languages: "complete",
    certifications: "empty",
    projects: "empty",
    references: "empty",
  },
  data: {
    personal: {
      fullName: "Бат-Эрдэнэ Номин",
      headline: "Маркетингийн менежер",
      email: "nomin@example.mn",
      phone: "+976 9911 2233",
      location: "Улаанбаатар, Монгол",
    },
    experience: [
      {
        id: "exp_001",
        company: "Монгол Маркет ХХК",
        role: "Маркетингийн мэргэжилтэн",
        startDate: "2023",
        endDate: "Одоо",
        description:
          "Сошиал кампанит ажил, контент төлөвлөлт, борлуулалтын дэмжих материал дээр ажилласан.",
      },
    ],
    education: [
      {
        id: "edu_001",
        school: "МУИС",
        degree: "Бизнесийн удирдлага",
        startDate: "2018",
        endDate: "2022",
      },
    ],
    skills: ["Контент төлөвлөлт", "Сошиал медиа", "Судалгаа", "Тайлан бэлтгэх"],
    languages: ["Монгол - эх хэл", "Англи - дунд түвшин"],
    certifications: [],
    projects: [],
    references: [],
  },
};

export const sampleOrders: Order[] = [
  {
    id: "ord_demo_001",
    userId: "user_demo_001",
    cvId: "cv_demo_001",
    status: "paid",
    amount: 9900,
    currency: "MNT",
    provider: "manual",
    providerPaymentId: "demo-payment",
    createdAt: "2026-07-20T09:10:00.000Z",
    paidAt: "2026-07-20T09:12:00.000Z",
  },
  {
    id: "ord_demo_002",
    userId: "user_demo_002",
    cvId: "cv_demo_002",
    status: "failed",
    amount: 9900,
    currency: "MNT",
    provider: "manual",
    createdAt: "2026-07-20T09:16:00.000Z",
  },
];
