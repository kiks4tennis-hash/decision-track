import { supabase } from "../lib/supabase";
import { Decision } from "../types/decision";

export const fetchDecisions = async (): Promise<Decision[]> => {
  const { data, error } = await supabase
    .from("decisions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Decision[];
};

export const createDecision = async (decision: Partial<Decision>) => {
  const { error } = await supabase.from("decisions").insert([decision]);
  if (error) throw error;
};

export const deleteDecision = async (id: string) => {
  const { error } = await supabase.from("decisions").delete().eq("id", id);
  if (error) throw error;
};

export const updateDecisionResult = async (
  id: string,
  updates: {
    title?: string;
    confidence?: number;
    result?: string;
  }
) => {

  const res = await supabase
    .from("decisions")
    .update({ ...updates})
    .eq("id", id)
    .select();

    if (res.error) throw res.error;
};


  // console.log("update id:", id)
  // console.log("update title:", updates.title)
  // console.log("update result:", updates.result)
  // console.log("update confidence:", updates.confidence)

  // console.log("updated rows:", res.data);
  // console.log("error:", res.error);
  // console.log("update payload:", res);
