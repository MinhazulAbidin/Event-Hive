export interface Organizer {
  id: number;
  name: string;
  email: string;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  available_seats: number;
  price: number;
  organizer_id: number;
  organizer?: Organizer;
  created_at: string;
  updated_at: string;
}
