import { Profile } from "../domain/types";

export const PROFILES: Profile[] = [
  {
    id: "p_1001",
    displayName: "Aarav Sharma",
    age: 28,
    heightCm: 178,
    religion: "Hindu",
    community: "Brahmin",
    caste: "Iyer",
    location: "Delhi",
    languages: ["Hindi", "English"],
    education: "B.Tech",
    profession: "Software Engineer",
    incomeAnnual: 1500000,
  },
  {
    id: "p_1002",
    displayName: "Ananya Patel",
    age: 26,
    heightCm: 165,
    religion: "Hindu",
    community: "LevaPatel",
    location: "Ahmedabad",
    languages: ["Gujarati", "English"],
    education: "MBA",
    profession: "Product Manager",
    incomeAnnual: 1200000,
  },
  {
    id: "p_1003",
    displayName: "Zain Khan",
    age: 30,
    heightCm: 180,
    religion: "Muslim",
    community: "Sunni",
    location: "Mumbai",
    languages: ["Urdu", "Hindi", "English"],
    education: "MS",
    profession: "Data Scientist",
    incomeAnnual: 1800000,
  }
];

