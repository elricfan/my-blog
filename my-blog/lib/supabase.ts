// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

// 这里的 ! 是告诉 TS："放心，这变量一定存在"，避免它报错说可能是 undefined
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);