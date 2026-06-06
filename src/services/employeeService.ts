import { supabase } from "../lib/supabase";

export const getEmployees = async () => {
  const { data, error } = await supabase
    .from("employees")
    .select("*")
    .order("created_at");

  if (error) throw error;

  return data;
};
