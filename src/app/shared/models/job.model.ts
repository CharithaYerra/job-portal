export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  applicants?: string[];   // emails of applicants
}
