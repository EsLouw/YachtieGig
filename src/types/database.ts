export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "captain" | "crew";

export type CrewPosition =
  | "deckhand"
  | "stew"
  | "chef"
  | "engineer"
  | "bosun"
  | "first_officer"
  | "captain"
  | "other";

export type GigStatus = "open" | "filled" | "completed";
export type ApplicationStatus = "pending" | "accepted" | "declined";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          updated_at: string;
          full_name: string | null;
          avatar_url: string | null;
          phone: string | null;
          role: UserRole;
          position: CrewPosition | null;
          daily_rate: number | null;
          bio: string | null;
          skills: string[];
          availability_status: boolean;
          yacht_name: string | null;
          yacht_size: number | null;
          company_name: string | null;
          cv_url: string | null;
          certifications: string[];
          work_history: Json;
        };
        Insert: {
          id: string;
          updated_at?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          role: UserRole;
          position?: CrewPosition | null;
          daily_rate?: number | null;
          bio?: string | null;
          skills?: string[];
          availability_status?: boolean;
          yacht_name?: string | null;
          yacht_size?: number | null;
          company_name?: string | null;
          cv_url?: string | null;
          certifications?: string[];
          work_history?: Json;
        };
        Update: {
          id?: string;
          updated_at?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          role?: UserRole;
          position?: CrewPosition | null;
          daily_rate?: number | null;
          bio?: string | null;
          skills?: string[];
          availability_status?: boolean;
          yacht_name?: string | null;
          yacht_size?: number | null;
          company_name?: string | null;
          cv_url?: string | null;
          certifications?: string[];
          work_history?: Json;
        };
        Relationships: [];
      };
      gigs: {
        Row: {
          id: string;
          captain_id: string;
          title: string;
          description: string;
          position_required: CrewPosition;
          day_rate: number;
          start_date: string;
          duration_days: number;
          yacht_name: string;
          status: GigStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          captain_id: string;
          title: string;
          description: string;
          position_required: CrewPosition;
          day_rate: number;
          start_date: string;
          duration_days?: number;
          yacht_name: string;
          status?: GigStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          captain_id?: string;
          title?: string;
          description?: string;
          position_required?: CrewPosition;
          day_rate?: number;
          start_date?: string;
          duration_days?: number;
          yacht_name?: string;
          status?: GigStatus;
          created_at?: string;
        };
        Relationships: [];
      };
      applications: {
        Row: {
          id: string;
          gig_id: string;
          crew_id: string;
          status: ApplicationStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          gig_id: string;
          crew_id: string;
          status?: ApplicationStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          gig_id?: string;
          crew_id?: string;
          status?: ApplicationStatus;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      crew_position: CrewPosition;
    };
    CompositeTypes: Record<string, never>;
  };
}
