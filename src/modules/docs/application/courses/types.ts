export interface Lesson {
  title: string;
  summary: string;
  body: string;
}

export interface Course {
  slug: (typeof semesters)[number]["slug"];
  overview?: string;
  title: string;
  summary: string;
  units: { title: string; summary: string; lessons: Lesson[] }[];
}

export const semesters = [
  { slug: "im1", id: "abca0001-0000-4000-8000-000000000001", label: "IM 1 · Year 2, Sem 2" },
  { slug: "im2", id: "abca0002-0000-4000-8000-000000000001", label: "IM 2 · Year 3, Sem 1" },
  { slug: "javascript", id: "abca0003-0000-4000-8000-000000000001", label: "Full-stack JavaScript" },
  { slug: "frontend", id: "abca0004-0000-4000-8000-000000000001", label: "Frontend development" },
  { slug: "databases", id: "abca0005-0000-4000-8000-000000000001", label: "Docker and MySQL" },
] as const;
