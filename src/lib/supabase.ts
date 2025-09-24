import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.https://ahxxjozzmnphjwpaizgs.supabase.co
const supabaseAnonKey = process.env.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoeHhqb3p6bW5waGp3cGFpemdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MTkwNzIsImV4cCI6MjA3NDI5NTA3Mn0.V8UylUfmeyRYaaszMbs_ZwkyEgJEsCk2ceiCNDvxvMs

export const supabase = createClient(supabaseUrl, supabaseAnonKey)