export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_answer_blocks: {
        Row: {
          created_at: string
          reason: string
          status: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          reason: string
          status: number
          user_id: string
        }
        Update: {
          created_at?: string
          reason?: string
          status?: number
          user_id?: string
        }
        Relationships: []
      }
      ai_settings: {
        Row: {
          custom_api_key: string | null
          custom_base_url: string | null
          custom_models: string[]
          google_translate_fallback: boolean
          id: boolean
          openrouter_api_key: string | null
          openrouter_models: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          custom_api_key?: string | null
          custom_base_url?: string | null
          custom_models?: string[]
          google_translate_fallback?: boolean
          id?: boolean
          openrouter_api_key?: string | null
          openrouter_models?: string[]
          updated_at?: string
        }
        Update: {
          custom_api_key?: string | null
          custom_base_url?: string | null
          custom_models?: string[]
          google_translate_fallback?: boolean
          id?: boolean
          openrouter_api_key?: string | null
          openrouter_models?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      book_categories: {
        Row: {
          course_id: string
          created_at: string
          id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      book_equivalents: {
        Row: {
          book_id: string
          created_at: string
          equivalent_book_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          created_at?: string
          equivalent_book_id: string
          id?: string
        }
        Update: {
          book_id?: string
          created_at?: string
          equivalent_book_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "book_equivalents_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "book_equivalents_equivalent_book_id_fkey"
            columns: ["equivalent_book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      book_exam_files: {
        Row: {
          book_id: string
          created_at: string
          file_path: string
          file_type: string
          id: string
          title: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          book_id: string
          created_at?: string
          file_path: string
          file_type: string
          id?: string
          title?: string | null
          uploaded_by?: string | null
        }
        Update: {
          book_id?: string
          created_at?: string
          file_path?: string
          file_type?: string
          id?: string
          title?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "book_exam_files_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      book_exam_questions: {
        Row: {
          book_id: string
          created_at: string
          created_by: string | null
          id: string
          question: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          book_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          question: string
          sort_order?: number
        }
        Update: {
          book_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          question?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "book_exam_questions_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      books: {
        Row: {
          category_id: string | null
          course_id: string
          cover_path: string | null
          created_at: string
          description: string | null
          id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          course_id: string
          cover_path?: string | null
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          course_id?: string
          cover_path?: string | null
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "books_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "book_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "books_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string
          description: string | null
          id: string
          library_url: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          library_url?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          library_url?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      homepage_blocks: {
        Row: {
          body_ar: string | null
          body_en: string | null
          body_fa: string | null
          created_at: string
          icon: string | null
          id: string
          image_url: string | null
          kind: string
          sort_order: number
          title_ar: string | null
          title_en: string | null
          title_fa: string | null
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          body_ar?: string | null
          body_en?: string | null
          body_fa?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          image_url?: string | null
          kind?: string
          sort_order?: number
          title_ar?: string | null
          title_en?: string | null
          title_fa?: string | null
          updated_at?: string
          visible?: boolean
        }
        Update: {
          body_ar?: string | null
          body_en?: string | null
          body_fa?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          image_url?: string | null
          kind?: string
          sort_order?: number
          title_ar?: string | null
          title_en?: string | null
          title_fa?: string | null
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      lesson_exercises: {
        Row: {
          created_at: string
          created_by: string | null
          exercise_type: string
          expected_answer: string
          id: string
          lesson_id: string
          options: Json | null
          question: string
          sort_order: number
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          exercise_type?: string
          expected_answer?: string
          id?: string
          lesson_id: string
          options?: Json | null
          question: string
          sort_order?: number
          source?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          exercise_type?: string
          expected_answer?: string
          id?: string
          lesson_id?: string
          options?: Json | null
          question?: string
          sort_order?: number
          source?: string
          updated_at?: string
        }
        Relationships: []
      }
      lessons: {
        Row: {
          audio_url: string | null
          book_id: string | null
          content: string | null
          course_id: string
          created_at: string
          created_by: string | null
          explanation: string | null
          id: string
          no_exam_required: boolean
          original_text: string | null
          slide_url: string | null
          sort_order: number
          title: string
          translation: string | null
          updated_at: string
          video_embed: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          book_id?: string | null
          content?: string | null
          course_id: string
          created_at?: string
          created_by?: string | null
          explanation?: string | null
          id?: string
          no_exam_required?: boolean
          original_text?: string | null
          slide_url?: string | null
          sort_order?: number
          title: string
          translation?: string | null
          updated_at?: string
          video_embed?: string | null
        }
        Update: {
          audio_url?: string | null
          book_id?: string | null
          content?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          explanation?: string | null
          id?: string
          no_exam_required?: boolean
          original_text?: string | null
          slide_url?: string | null
          sort_order?: number
          title?: string
          translation?: string | null
          updated_at?: string
          video_embed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      phone_otp_codes: {
        Row: {
          attempts: number
          code_hash: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          phone: string
          purpose: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          phone: string
          purpose?: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          phone?: string
          purpose?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          pending_teacher: boolean
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          pending_teacher?: boolean
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          pending_teacher?: boolean
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      question_replies: {
        Row: {
          attachments: NonNullable<Json>
          body: string
          created_at: string
          id: string
          question_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          body: string
          created_at?: string
          id?: string
          question_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          body?: string
          created_at?: string
          id?: string
          question_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_replies_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          attachments: NonNullable<Json>
          body: string
          book_id: string | null
          course_id: string | null
          created_at: string
          id: string
          lesson_id: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          body: string
          book_id?: string | null
          course_id?: string | null
          created_at?: string
          id?: string
          lesson_id?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          body?: string
          book_id?: string | null
          course_id?: string | null
          created_at?: string
          id?: string
          lesson_id?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          created_at: string
          key: string
          updated_at: string
          value_ar: string | null
          value_en: string | null
          value_fa: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          updated_at?: string
          value_ar?: string | null
          value_en?: string | null
          value_fa?: string | null
        }
        Update: {
          created_at?: string
          key?: string
          updated_at?: string
          value_ar?: string | null
          value_en?: string | null
          value_fa?: string | null
        }
        Relationships: []
      }
      sms_settings: {
        Row: {
          api_key: string | null
          auth_mode: string
          body_template: string | null
          code_ttl_seconds: number
          enabled: boolean
          headers_json: string | null
          http_method: string
          id: boolean
          message_template: string
          send_url: string | null
          sender: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          auth_mode?: string
          body_template?: string | null
          code_ttl_seconds?: number
          enabled?: boolean
          headers_json?: string | null
          http_method?: string
          id?: boolean
          message_template?: string
          send_url?: string | null
          sender?: string | null
          updated_at?: string
        }
        Update: {
          api_key?: string | null
          auth_mode?: string
          body_template?: string | null
          code_ttl_seconds?: number
          enabled?: boolean
          headers_json?: string | null
          http_method?: string
          id?: boolean
          message_template?: string
          send_url?: string | null
          sender?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      teacher_book_access: {
        Row: {
          book_id: string
          created_at: string
          id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          created_at?: string
          id?: string
          teacher_id: string
        }
        Update: {
          book_id?: string
          created_at?: string
          id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_book_access_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_course_access: {
        Row: {
          course_id: string
          created_at: string
          id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          teacher_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_course_access_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          badge_key: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_key: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_key?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      user_exercise_attempts: {
        Row: {
          ai_feedback: string | null
          correct_answer: string | null
          created_at: string
          exercise_id: string
          id: string
          is_correct: boolean
          score: number
          user_answer: string
          user_id: string
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: string | null
          correct_answer?: string | null
          created_at?: string
          exercise_id: string
          id?: string
          is_correct?: boolean
          score?: number
          user_answer: string
          user_id: string
          xp_awarded?: number
        }
        Update: {
          ai_feedback?: string | null
          correct_answer?: string | null
          created_at?: string
          exercise_id?: string
          id?: string
          is_correct?: boolean
          score?: number
          user_answer?: string
          user_id?: string
          xp_awarded?: number
        }
        Relationships: []
      }
      user_lesson_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          status: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          status?: string
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          status?: string
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      user_reading_positions: {
        Row: {
          lesson_id: string
          scroll_ratio: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          lesson_id: string
          scroll_ratio?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          lesson_id?: string
          scroll_ratio?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_reading_positions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_stats: {
        Row: {
          created_at: string
          current_streak: number
          hearts: number
          hearts_refill_at: string | null
          last_activity_date: string | null
          league: string
          longest_streak: number
          total_xp: number
          updated_at: string
          user_id: string
          weekly_reset_at: string
          weekly_xp: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_streak?: number
          hearts?: number
          hearts_refill_at?: string | null
          last_activity_date?: string | null
          league?: string
          longest_streak?: number
          total_xp?: number
          updated_at?: string
          user_id: string
          weekly_reset_at?: string
          weekly_xp?: number
        }
        Update: {
          created_at?: string
          current_streak?: number
          hearts?: number
          hearts_refill_at?: string | null
          last_activity_date?: string | null
          league?: string
          longest_streak?: number
          total_xp?: number
          updated_at?: string
          user_id?: string
          weekly_reset_at?: string
          weekly_xp?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_access_question: { Args: { _question_id: string }; Returns: boolean }
      get_exercise_for_grading: {
        Args: { _exercise_id: string }
        Returns: {
          exercise_type: string
          expected_answer: string
          id: string
          lesson_id: string
          question: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_attached_book_cover: { Args: { p_path: string }; Returns: boolean }
      record_ai_answer_block: {
        Args: { p_reason: string; p_status: number }
        Returns: undefined
      }
      record_graded_attempt: {
        Args: {
          _correct_answer: string
          _exercise_id: string
          _feedback: string
          _is_correct: boolean
          _score: number
          _user_answer: string
        }
        Returns: Json
      }
      teacher_has_book_access: {
        Args: { _book_id: string; _user_id: string }
        Returns: boolean
      }
      teacher_has_course_access: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "student" | "teacher" | "owner"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "student", "teacher", "owner"],
    },
  },
} as const
