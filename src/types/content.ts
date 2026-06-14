/** Shared content types (client-safe — types only, no runtime imports). */

export interface EventItem {
  id: number;
  date: string;
  type: string;
  title: string;
  description: string;
  fullDescription: string;
  duration: string;
  location: string;
  difficulty: string;
  participants: string;
  benefits: string[];
  images: string[];
  registrationLink: string;
  isRegistrationOpen: boolean;
}
