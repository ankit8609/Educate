import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://exqhiqltnyajhpzmwisy.supabase.co"; // ✅ Must be exact
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4cWhpcWx0bnlhamhwem13aXN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3OTU3MzYsImV4cCI6MjA3MzM3MTczNn0.8LRvV9J0T0YE04o51prp1hBsyEiUXq3mrf00la4vCy0"; // ✅ Must be correct

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
