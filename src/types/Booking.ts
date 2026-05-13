export interface Booking {
  id: number;
  num_booked_seats: number;
  date: string;
  user_id: number;
  event_id: number;
  created_at: string;
  updated_at: string;
  notes: string;
}