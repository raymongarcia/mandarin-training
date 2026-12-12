export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      learning_progress: {
        Row: {
          user_id: string;
          progress: Json;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          progress: Json;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          progress?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      learning_activity: {
        Row: {
          user_id: string;
          activity_date: string;
          active_seconds: number;
        };
        Insert: {
          user_id: string;
          activity_date?: string;
          active_seconds: number;
        };
        Update: {
          user_id?: string;
          activity_date?: string;
          active_seconds?: number;
        };
        Relationships: [];
      };
      practice_cards: {
        Row: {
          user_id: string;
          card_id: string;
          due_at: string;
          interval_days: number;
          ease: number;
          reps: number;
          lapses: number;
          step: number;
          last_rating: "again" | "hard" | "good" | "easy" | null;
          last_reviewed_at: string | null;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          card_id: string;
          due_at: string;
          interval_days: number;
          ease: number;
          reps: number;
          lapses: number;
          step: number;
          last_rating?: "again" | "hard" | "good" | "easy" | null;
          last_reviewed_at?: string | null;
          updated_at: string;
        };
        Update: {
          user_id?: string;
          card_id?: string;
          due_at?: string;
          interval_days?: number;
          ease?: number;
          reps?: number;
          lapses?: number;
          step?: number;
          last_rating?: "again" | "hard" | "good" | "easy" | null;
          last_reviewed_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      record_learning_activity: {
        Args: { p_seconds: number };
        Returns: undefined;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
