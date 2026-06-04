export type DashboardRecentEvent = {
  id: string;
  title: string;
  type: string;
  date: string; 
};

export type DashboardMostPopular = {
  id: string;
  title: string;
  participant_count: number;
};

export type DashboardStats = {
  total_events: number;
  total_registrations: number;
  upcoming_7_days: number;
  avg_rating: number;
  recent_events: DashboardRecentEvent[];
  most_popular: DashboardMostPopular[];
};
