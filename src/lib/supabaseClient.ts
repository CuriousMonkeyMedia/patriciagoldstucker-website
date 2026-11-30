import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string | null;
  cover_image_url: string | null;
  genre: string | null;
  pages: number | null;
  published_year: number | null;
  reader_rating: number;
  total_reviews: number;
  copies_sold: number;
  language: string;
  isbn: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}
