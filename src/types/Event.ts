import type { Category } from "./Category";

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  place: string;
  num_seats: number;
  created_at: string;
  updated_at: string;
  notes: string;
  categories: Category[];
}