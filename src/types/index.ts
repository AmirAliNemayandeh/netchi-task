// src/types/index.ts
export interface Service {
  id: number;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number;
  duration: string;
  rating: number;
  users: number;
  image: string;
  features: string[];
  color: string;
}

export type ServiceCategory =
  | "اینترنت"
  | "پرینت"
  | "اسکن"
  | "گرافیک"
  | "خدمات اداری"
  | "گیمینگ"
  | "همه"
  | "وب";

export interface ServiceFilter {
  category: ServiceCategory;
  minPrice: number;
  maxPrice: number;
  sortBy: "popularity" | "price-low" | "price-high" | "rating";
}

export interface User {
  id?: string;
  email?: string;
  phone?: string;
  fullName?: string;
  createdAt?: Date;
}

export interface AuthFormData {
  email?: string;
  phone?: string;
  password: string;
  otp?: string;
  fullName?: string;
  confirmPassword?: string;
}
